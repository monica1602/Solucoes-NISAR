import { SOLUCOES, TEMAS } from './solucoes.js';
import { ranking } from './motor.js';

const posicao = new Map(ranking(SOLUCOES).map((s, i) => [s.id, i + 1]));
const lista = document.getElementById('lista');
const filtros = document.getElementById('filtros');
const modal = document.getElementById('modal');
let ultimoFoco = null;
const ficha = document.getElementById('ficha');
let tema = 'todos';

const li = (itens) => `<ul>${itens.map((i) => `<li>${i}</li>`).join('')}</ul>`;

function desenharFiltros() {
  const temas = ['todos', ...new Set(SOLUCOES.map((s) => s.tema))];
  filtros.innerHTML = temas
    .map((t) => `<button data-tema="${t}" class="${t === tema ? 'ativo' : ''}">${t === 'todos' ? 'Todas' : TEMAS[t]}</button>`)
    .join('');
}

function desenharLista() {
  lista.innerHTML = SOLUCOES.filter((s) => tema === 'todos' || s.tema === tema)
    .map((s) => {
      const p = posicao.get(s.id);
      return `<article class="cartao${p <= 3 ? ' destaque' : ''}">
        <div class="icone">${s.icone}</div>
        <span class="selo">Solução ${s.id}</span><span class="selo${p <= 3 ? ' ok' : ''}">${p}º no ranking</span>
        <h3>${s.nome}</h3>
        <p><b>${s.titulo}.</b> ${s.problema}</p>
        <p><small>📍 ${s.regiao}</small></p>
        <button class="botao sec" data-id="${s.id}">Ver ficha completa</button>
      </article>`;
    })
    .join('');
}

function abrir(id, origem = document.activeElement) {
  const s = SOLUCOES.find((x) => x.id === id);
  ficha.innerHTML = `
    <span class="selo">Solução ${s.id}</span><span class="selo">${posicao.get(s.id)}º no ranking</span>
    <h2 id="ficha-titulo">${s.icone} ${s.nome}</h2>
    <dl class="ficha">
      <dt>1. Nome (PT / EN)</dt><dd>${s.nome} – ${s.titulo} / <i>${s.nomeEn}</i></dd>
      <dt>2. Problema ambiental</dt><dd>${s.problema}</dd>
      <dt>3. Contexto e justificativa</dt><dd>${s.contexto}</dd>
      <dt>4. Objetivo principal</dt><dd>${s.objetivo}</dd>
      <dt>5. Objetivos específicos</dt><dd>${li(s.especificos)}</dd>
      <dt>6. Público-alvo</dt><dd>${s.publico}</dd>
      <dt>7. Região sugerida</dt><dd>${s.regiao}</dd>
      <dt>8. Dados necessários</dt><dd>${s.dados}</dd>
      <dt>9. Produtos NISAR</dt><dd>${s.produtos} <span class="selo aviso">confirmar disponibilidade no ASF</span></dd>
      <dt>10. Metodologia</dt><dd>${s.metodologia}</dd>
      <dt>11. Tecnologias</dt><dd>${s.tecnologias}</dd>
      <dt>12. Funcionalidades</dt><dd>${li(s.funcionalidades)}</dd>
      <dt>13. Arquitetura</dt><dd>${s.arquitetura}</dd>
      <dt>14. Diferencial</dt><dd>${s.diferencial}</dd>
      <dt>15. Benefícios</dt><dd>${s.beneficios}</dd>
      <dt>16. Limitações</dt><dd>${s.limitacoes}</dd>
      <dt>17. Riscos técnicos</dt><dd>${s.riscos}</dd>
      <dt>18. Complexidade</dt><dd>${s.complexidadeTexto}</dd>
      <dt>19. Viabilidade no hackathon</dt><dd>${s.viabilidadeTexto}</dd>
      <dt>20. Expansão futura</dt><dd>${s.expansao}</dd>
      <dt>Como evitar interpretação errada</dt><dd>${s.diferenciarSinal}</dd>
      <dt>Layout e navegação</dt><dd>${s.layout}</dd>
    </dl>
    <div class="info-box"><b>Exemplo prático:</b> ${s.exemplo}</div>
    <h3>Parte E – MVP em 48 horas</h3>
    <dl class="ficha">
      <dt>Indispensável</dt><dd>${li(s.mvp.indispensaveis)}</dd>
      <dt>Opcional</dt><dd>${li(s.mvp.opcionais)}</dd>
      <dt>Dados mínimos</dt><dd>${s.mvp.dadosMinimos}</dd>
      <dt>Se não houver dados NISAR</dt><dd>${s.mvp.alternativa}</dd>
      <dt>Critério de conclusão</dt><dd>App abre, mostra o mapa com as duas datas, calcula o indicador principal, explica o método e as limitações, e o código está público com instruções de execução.</dd>
    </dl>`;
  ultimoFoco = origem;
  for (const el of document.body.children) if (el !== modal) el.inert = true;
  modal.classList.add('aberto');
  document.getElementById('fechar').focus();
  history.replaceState(null, '', `#s${id}`);
}

function fechar() {
  if (!modal.classList.contains('aberto')) return;
  modal.classList.remove('aberto');
  for (const el of document.body.children) el.inert = false;
  if (ultimoFoco) ultimoFoco.focus();
  history.replaceState(null, '', location.pathname);
}

filtros.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  tema = b.dataset.tema;
  desenharFiltros();
  desenharLista();
});
lista.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-id]');
  if (b) abrir(Number(b.dataset.id), b);
});
document.getElementById('fechar').addEventListener('click', fechar);
modal.addEventListener('click', (e) => e.target === modal && fechar());
document.addEventListener('keydown', (e) => e.key === 'Escape' && fechar());

desenharFiltros();
desenharLista();
const inicial = /^#s(\d+)$/.exec(location.hash);
if (inicial) abrir(Number(inicial[1]));
