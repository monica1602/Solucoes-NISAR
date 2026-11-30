import * as m from './motor.js';

const L = 120, A = 80, KM2 = 0.25, NIVEL_SECA = 1.2;
const $ = (id) => document.getElementById(id);
let semente = 7;
let regiao, classesSeca, classesCheia, dbSeca, dbCheia;

function preparar() {
  regiao = m.gerarRegiao(L, A, semente);
  classesSeca = m.classificarTerreno(regiao, NIVEL_SECA);
  classesCheia = m.classificarTerreno(regiao, Number($('nivel').value));
  dbSeca = m.simularSAR(classesSeca, semente * 11 + 1);
  dbCheia = m.simularSAR(classesCheia, semente * 11 + 2);
  if ($('filtro').checked) {
    dbSeca = m.filtroMedia(dbSeca, L, A);
    dbCheia = m.filtroMedia(dbCheia, L, A);
  }
}

function pintar(canvas, db, mascara, outra, ehDepois) {
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(L, A);
  const mostrar = $('mascara').checked;
  for (let i = 0; i < db.length; i++) {
    let g = Math.max(0, Math.min(255, ((db[i] + 26) / 26) * 255));
    let r = g, gg = g, b = g;
    if (mostrar) {
      const seca = ehDepois ? outra[i] : mascara[i];
      const cheia = ehDepois ? mascara[i] : outra[i];
      if (seca && cheia) [r, gg, b] = [59, 130, 246];
      else if (cheia && ehDepois) [r, gg, b] = [249, 115, 22];
      else if (seca) [r, gg, b] = [34, 197, 94];
    }
    const k = i * 4;
    img.data[k] = r; img.data[k + 1] = gg; img.data[k + 2] = b; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

function histograma(limiar) {
  const cv = $('hist');
  const ctx = cv.getContext('2d');
  const min = -30, max = 6, n = 72;
  const bins = m.histograma(dbCheia, min, max, n);
  const topo = Math.max(...bins);
  ctx.clearRect(0, 0, cv.width, cv.height);
  const w = cv.width / n;
  bins.forEach((c, i) => {
    const x0 = min + i * ((max - min) / n);
    ctx.fillStyle = x0 < limiar ? '#3b82f6' : '#94a3b8';
    const h = (c / topo) * (cv.height - 20);
    ctx.fillRect(i * w, cv.height - 14 - h, w - 1, h);
  });
  const xl = ((limiar - min) / (max - min)) * cv.width;
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(xl, 0); ctx.lineTo(xl, cv.height - 14); ctx.stroke();
  ctx.fillStyle = '#9fb0c8'; ctx.font = '10px sans-serif';
  [-30, -20, -10, 0].forEach((v) => ctx.fillText(`${v} dB`, ((v - min) / (max - min)) * cv.width + 2, cv.height - 3));
}

const fmt = (v, d = 0) => v.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d });

function atualizar() {
  const limiar = Number($('limiar').value);
  $('v-limiar').textContent = `${fmt(limiar, 1)} dB`;
  $('v-nivel').textContent = fmt(Number($('nivel').value), 1);
  const mSeca = m.mascaraAgua(dbSeca, limiar);
  const mCheia = m.mascaraAgua(dbCheia, limiar);
  pintar($('cv-antes'), dbSeca, mSeca, mCheia, false);
  pintar($('cv-depois'), dbCheia, mCheia, mSeca, true);
  histograma(limiar);
  const e = m.estatisticas(mSeca, mCheia, KM2, regiao.populacao);
  const c = m.matrizConfusao(mCheia, classesCheia);
  $('indicadores').innerHTML = [
    [fmt(e.areaTotal) + ' km²', 'área analisada'],
    [fmt(e.areaAntes) + ' km²', 'água na estiagem'],
    [fmt(e.areaDepois) + ' km²', 'água na cheia'],
    [fmt(e.novaAgua) + ' km²', 'nova área inundada'],
    [e.variacaoPct === null ? 'n/d' : (e.variacaoPct >= 0 ? '+' : '') + fmt(e.variacaoPct) + '%', e.variacaoPct === null ? 'variação (sem água na estiagem)' : 'variação da área de água'],
    [fmt(e.populacaoExposta), 'pessoas em área nova inundada (fictício)'],
    [fmt(c.precisao * 100) + '%', 'precisão (pixels marcados que eram água)'],
    [fmt(c.revocacao * 100) + '%', 'revocação (água real encontrada)'],
  ].map(([v, t]) => `<div class="indicador"><b>${v}</b><small>${t}</small></div>`).join('');
}

function cortar(pct) {
  $('cv-depois').style.clipPath = `inset(0 0 0 ${pct}%)`;
  $('linha').style.left = `${pct}%`;
  $('corte').value = pct;
}

const comp = $('comparador');
let arrastando = false;
const mover = (ev) => {
  const r = comp.getBoundingClientRect();
  cortar(Math.max(0, Math.min(100, ((ev.clientX - r.left) / r.width) * 100)));
};
comp.addEventListener('pointerdown', (ev) => { arrastando = true; comp.setPointerCapture(ev.pointerId); mover(ev); });
comp.addEventListener('pointermove', (ev) => arrastando && mover(ev));
comp.addEventListener('pointerup', () => (arrastando = false));
$('corte').addEventListener('input', (e) => cortar(Number(e.target.value)));

$('limiar').addEventListener('input', atualizar);
$('mascara').addEventListener('change', atualizar);
['nivel', 'filtro'].forEach((id) => $(id).addEventListener(id === 'nivel' ? 'input' : 'change', () => { preparar(); atualizar(); }));
$('otsu').addEventListener('click', () => {
  const t = m.limiarOtsu([...dbSeca, ...dbCheia], -30, 6, 72);
  $('limiar').value = Math.round(t * 2) / 2;
  atualizar();
});
$('nova').addEventListener('click', () => { semente = Math.floor(Math.random() * 1e6); preparar(); atualizar(); });

preparar();
atualizar();
