# Soluções NISAR – Dancing with the SARs (NASA Space Apps 2026)

Site que organiza dez propostas de aplicativos com dados do radar **NASA-ISRO NISAR**, compara as propostas com notas e pesos, detalha as três melhores e apresenta o MVP recomendado: **SAR FloodWatch**, monitoramento de inundações no Pantanal.

**Site:** https://monica1602.github.io/Solucoes-NISAR/ (depois de ativar o GitHub Pages)

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Três caminhos priorizados, resumo da missão e análise do desafio (Parte A) |
| `solucoes.html` | As 10 propostas com ficha completa (20 itens), exemplo prático e MVP (Partes B a E) |
| `comparacao.html` | Tabela com 10 critérios, pesos ajustáveis e ranking (Partes F e G) |
| `top3.html` | Detalhamento das três melhores e por que as outras ficaram abaixo (Parte H) |
| `floodwatch.html` | Demonstração interativa simulada, MVP, estrutura do repositório e plano de 48 h (Parte I) |
| `dados.html` | Fontes de dados, fluxo de processamento SAR, IA, mapa das regiões e glossário |
| `apresentacao.html` | 10 slides e roteiro oral de 3 minutos (Parte J) |

## Ranking padrão (pesos do prompt)

1. SAR FloodWatch – 4,58
2. ForestPulse SAR – 4,30
3. EarthChange Explorer – 4,18

As notas são avaliações da equipe, não medições.

## Como rodar

Site estático, sem build (HTML, CSS e JavaScript puro). Os scripts usam módulos ES, então abra por um servidor:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Testes (Node 18+):

```bash
node --test tests/*.test.mjs
```

## Publicar no GitHub Pages

1. No GitHub, abra o repositório → **Settings** → **Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)` → **Save**.
3. Em 1 a 2 minutos o site fica em https://monica1602.github.io/Solucoes-NISAR/.

## Limitações

- A demonstração do FloodWatch usa uma **região fictícia e dados simulados** no navegador; não são observações NISAR.
- A disponibilidade de cenas NISAR (datas, modos, polarizações) sobre cada região **precisa ser confirmada** no ASF Vertex ou no Earthdata Search.
- O mapa da página de dados usa Leaflet e OpenStreetMap carregados da internet.

## Licença

MIT.
