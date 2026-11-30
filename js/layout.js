const PAGINAS = [
  ['index.html', 'Início'],
  ['solucoes.html', '10 soluções'],
  ['comparacao.html', 'Comparação e ranking'],
  ['top3.html', '3 melhores'],
  ['floodwatch.html', 'SAR FloodWatch'],
  ['dados.html', 'Dados e método'],
  ['apresentacao.html', 'Apresentação'],
];

const atual = location.pathname.split('/').pop() || 'index.html';
const topo = document.createElement('header');
topo.className = 'topo';
topo.innerHTML = `<div class="barra"><a class="marca" href="index.html">Soluções <span>NISAR</span></a><nav>${PAGINAS.map(
  ([href, nome]) => `<a href="${href}"${href === atual ? ' class="ativo" aria-current="page"' : ''}>${nome}</a>`
).join('')}</nav></div>`;
document.body.prepend(topo);

const rodape = document.createElement('footer');
rodape.innerHTML = 'Projeto para o desafio <a href="https://www.spaceappschallenge.org/2026/challenges/dancing-with-the-sars/" target="_blank" rel="noopener">Dancing with the SARs</a> – NASA Space Apps Challenge 2026. Notas e demonstrações são avaliações e simulações da equipe, não resultados oficiais da NASA ou do ISRO. · <a href="https://github.com/monica1602/Solucoes-NISAR" target="_blank" rel="noopener">Código no GitHub</a>';
document.body.append(rodape);
