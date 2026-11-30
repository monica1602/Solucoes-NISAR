import { SOLUCOES, CRITERIOS } from './solucoes.js';
import { PESOS_PADRAO, ranking } from './motor.js';

const NOMES_PESOS = {
  adequacao: 'Adequação ao desafio',
  viabilidade: 'Viabilidade técnica',
  dados: 'Disponibilidade de dados',
  impacto: 'Impacto ambiental e social',
  visualizacao: 'Qualidade da visualização',
  originalidade: 'Originalidade',
  escalabilidade: 'Potencial de expansão',
};
const fmt = (v) => (v + 1e-9).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let pesos = { ...PESOS_PADRAO };
const caixaPesos = document.getElementById('pesos');

function desenharPesos() {
  caixaPesos.innerHTML = Object.keys(PESOS_PADRAO)
    .map((k) => `<div class="controle"><label for="p-${k}">${NOMES_PESOS[k]} <b>${pesos[k]}%</b></label>
      <input type="range" id="p-${k}" data-k="${k}" min="0" max="40" step="5" value="${pesos[k]}"></div>`)
    .join('');
}

function desenharResultado() {
  const soma = Object.values(pesos).reduce((a, b) => a + b, 0);
  document.getElementById('soma').textContent = `Soma dos pesos: ${soma}% ${soma === 100 ? '' : '(normalizada para 100%)'}`;
  const r = ranking(SOLUCOES, pesos);
  document.getElementById('ranking').innerHTML = r
    .map((s, i) => `<div style="display:grid;grid-template-columns:2.2rem 1fr 4rem;gap:.6rem;align-items:center;margin:.35rem 0">
      <b>${i + 1}º</b>
      <div><a href="solucoes.html#s${s.id}">${s.icone} ${s.nome}</a> <small style="color:var(--suave)">– ${s.titulo}</small><div class="barra-pont"><div style="width:${(s.pontos / 5) * 100}%"></div></div></div>
      <b style="text-align:right">${fmt(s.pontos)}</b></div>`)
    .join('');
  const t = document.getElementById('tabela');
  t.innerHTML = `<thead><tr><th>Solução</th>${CRITERIOS.map((c) => `<th>${c.nome}</th>`).join('')}<th>Pontuação</th></tr></thead>
    <tbody>${r
      .map((s) => `<tr><td><a href="solucoes.html#s${s.id}">${s.nome}</a></td>${CRITERIOS.map((c) => {
        const v = s.notas[c.chave];
        const cor = c.chave === 'complexidade' ? 6 - v : v;
        return `<td class="n n${cor}">${v}</td>`;
      }).join('')}<td class="n"><b>${fmt(s.pontos)}</b></td></tr>`)
      .join('')}</tbody>`;
}

caixaPesos.addEventListener('input', (e) => {
  const k = e.target.dataset.k;
  if (!k) return;
  pesos[k] = Number(e.target.value);
  e.target.previousElementSibling.querySelector('b').textContent = `${pesos[k]}%`;
  desenharResultado();
});
document.getElementById('restaurar').addEventListener('click', () => {
  pesos = { ...PESOS_PADRAO };
  desenharPesos();
  desenharResultado();
});

desenharPesos();
desenharResultado();
