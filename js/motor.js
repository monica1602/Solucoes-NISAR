// Regras do site: pontuação das soluções e demonstração simulada de inundação.
// Os dados da demonstração são sintéticos (não são observações NISAR).

export const PESOS_PADRAO = {
  adequacao: 20,
  viabilidade: 20,
  dados: 15,
  impacto: 15,
  visualizacao: 10,
  originalidade: 10,
  escalabilidade: 10,
};

export function notaImpacto(notas) {
  return (notas.ambiental + notas.social) / 2;
}

export function pontuacao(notas, pesos = PESOS_PADRAO) {
  const valores = {
    adequacao: notas.adequacao,
    viabilidade: notas.viabilidade,
    dados: notas.dados,
    impacto: notaImpacto(notas),
    visualizacao: notas.visualizacao,
    originalidade: notas.originalidade,
    escalabilidade: notas.escalabilidade,
  };
  const total = Object.keys(PESOS_PADRAO).reduce((s, k) => s + (pesos[k] || 0), 0);
  if (total === 0) return 0;
  const soma = Object.keys(PESOS_PADRAO).reduce((s, k) => s + valores[k] * (pesos[k] || 0), 0);
  return soma / total;
}

export function ranking(solucoes, pesos = PESOS_PADRAO) {
  return solucoes
    .map((s) => ({ ...s, pontos: pontuacao(s.notas, pesos) }))
    .sort((a, b) => b.pontos - a.pontos || b.notas.viabilidade - a.notas.viabilidade || a.id - b.id);
}

// Gerador pseudoaleatório determinístico (mulberry32) para cenas reproduzíveis.
export function aleatorio(semente) {
  let t = semente >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function normal(rand) {
  const u = Math.max(rand(), 1e-12);
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export const CLASSES = { SOLO: 0, AGUA: 1, MATA: 2, MATA_ALAGADA: 3, CIDADE: 4 };

// Região fictícia inspirada em uma planície de inundação com rio meândrico.
export function gerarRegiao(largura = 120, altura = 80, semente = 7) {
  const rand = aleatorio(semente);
  const n = largura * altura;
  const cota = new Float32Array(n);
  const mata = new Uint8Array(n);
  const cidade = new Uint8Array(n);
  const populacao = new Float32Array(n);
  const cidades = [
    { x: 0.22 * largura, y: 0.62 * altura, r: 4, hab: 2400 },
    { x: 0.7 * largura, y: 0.48 * altura, r: 5, hab: 3600 },
    { x: 0.85 * largura, y: 0.2 * altura, r: 3, hab: 1200 },
  ];
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) {
      const i = y * largura + x;
      const centro = altura * (0.5 + 0.22 * Math.sin((x / largura) * Math.PI * 2.4));
      const dist = Math.abs(y - centro);
      cota[i] = dist * 0.18 + 0.6 * Math.sin(x * 0.21) * Math.cos(y * 0.17) + rand() * 0.25;
      mata[i] = Math.sin(x * 0.09 + y * 0.05) + Math.cos(y * 0.13) > 0.8 ? 1 : 0;
      for (const c of cidades) {
        const d = Math.hypot(x - c.x, y - c.y);
        if (d <= c.r) {
          cidade[i] = 1;
          mata[i] = 0;
          populacao[i] = c.hab / (Math.PI * c.r * c.r);
        }
      }
    }
  }
  return { largura, altura, cota, mata, cidade, populacao };
}

// nivel: cota da água (estiagem ~1, cheia ~4).
export function classificarTerreno(regiao, nivel) {
  const { cota, mata, cidade } = regiao;
  const classes = new Uint8Array(cota.length);
  for (let i = 0; i < cota.length; i++) {
    const alagado = cota[i] < nivel && !(cidade[i] && cota[i] > nivel - 0.8);
    if (cidade[i] && !alagado) classes[i] = CLASSES.CIDADE;
    else if (alagado) classes[i] = mata[i] ? CLASSES.MATA_ALAGADA : CLASSES.AGUA;
    else classes[i] = mata[i] ? CLASSES.MATA : CLASSES.SOLO;
  }
  return classes;
}

// Retroespalhamento médio (dB) didático por classe, em banda L, polarização HH.
export const SIGMA0_DB = {
  [CLASSES.SOLO]: -11,
  [CLASSES.AGUA]: -22,
  [CLASSES.MATA]: -7,
  [CLASSES.MATA_ALAGADA]: -2,
  [CLASSES.CIDADE]: -1,
};

export function simularSAR(classes, semente = 1, ruidoDb = 2.2) {
  const rand = aleatorio(semente);
  const db = new Float32Array(classes.length);
  for (let i = 0; i < classes.length; i++) db[i] = SIGMA0_DB[classes[i]] + normal(rand) * ruidoDb;
  return db;
}

export function filtroMedia(db, largura, altura, raio = 1) {
  const saida = new Float32Array(db.length);
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) {
      let soma = 0;
      let cont = 0;
      for (let dy = -raio; dy <= raio; dy++) {
        for (let dx = -raio; dx <= raio; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= largura || yy >= altura) continue;
          soma += Math.pow(10, db[yy * largura + xx] / 10);
          cont++;
        }
      }
      saida[y * largura + x] = 10 * Math.log10(soma / cont);
    }
  }
  return saida;
}

export function mascaraAgua(db, limiarDb) {
  const m = new Uint8Array(db.length);
  for (let i = 0; i < db.length; i++) m[i] = db[i] < limiarDb ? 1 : 0;
  return m;
}

export function estatisticas(antes, depois, km2PorPixel, populacao) {
  let a = 0;
  let d = 0;
  let nova = 0;
  let recuo = 0;
  let pessoas = 0;
  for (let i = 0; i < antes.length; i++) {
    a += antes[i];
    d += depois[i];
    if (depois[i] && !antes[i]) {
      nova++;
      if (populacao) pessoas += populacao[i];
    }
    if (antes[i] && !depois[i]) recuo++;
  }
  return {
    areaAntes: a * km2PorPixel,
    areaDepois: d * km2PorPixel,
    novaAgua: nova * km2PorPixel,
    recuo: recuo * km2PorPixel,
    variacaoPct: a === 0 ? (d === 0 ? 0 : null) : ((d - a) / a) * 100,
    areaTotal: antes.length * km2PorPixel,
    populacaoExposta: Math.round(pessoas),
  };
}

// Compara a máscara com a "verdade" da simulação (água aberta + mata alagada).
export function matrizConfusao(mascara, classes) {
  let vp = 0, fp = 0, fn = 0, vn = 0;
  for (let i = 0; i < mascara.length; i++) {
    const real = classes[i] === CLASSES.AGUA || classes[i] === CLASSES.MATA_ALAGADA;
    if (mascara[i] && real) vp++;
    else if (mascara[i]) fp++;
    else if (real) fn++;
    else vn++;
  }
  const precisao = vp + fp ? vp / (vp + fp) : 0;
  const revocacao = vp + fn ? vp / (vp + fn) : 0;
  return { vp, fp, fn, vn, precisao, revocacao };
}

export function histograma(valores, min, max, nBins) {
  const bins = new Array(nBins).fill(0);
  const passo = (max - min) / nBins;
  for (const v of valores) {
    if (v < min || v >= max) continue;
    bins[Math.floor((v - min) / passo)]++;
  }
  return bins;
}

// Limiar de Otsu sobre o histograma (método clássico para separar água de terra).
export function limiarOtsu(valores, min, max, nBins = 64) {
  const bins = histograma(valores, min, max, nBins);
  const total = bins.reduce((a, b) => a + b, 0);
  const passo = (max - min) / nBins;
  let somaTotal = 0;
  bins.forEach((c, i) => (somaTotal += c * i));
  let pesoB = 0, somaB = 0, melhor = 0, idx = 0;
  for (let i = 0; i < nBins; i++) {
    pesoB += bins[i];
    if (!pesoB) continue;
    const pesoF = total - pesoB;
    if (!pesoF) break;
    somaB += bins[i] * i;
    const mB = somaB / pesoB;
    const mF = (somaTotal - somaB) / pesoF;
    const entre = pesoB * pesoF * (mB - mF) ** 2;
    if (entre > melhor) {
      melhor = entre;
      idx = i;
    }
  }
  return min + (idx + 1) * passo;
}
