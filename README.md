# Soluções NISAR – Dancing with the SARs (NASA Space Apps 2026)

Site que organiza **dez propostas de aplicativos** com dados do radar **NASA-ISRO NISAR**. Ele compara as propostas com notas e pesos, detalha as três melhores e apresenta o MVP recomendado: **SAR FloodWatch**, monitoramento de inundações no Pantanal.

**Site publicado:** https://monica1602.github.io/Solucoes-NISAR/

> **Aviso:** a demonstração do FloodWatch usa uma **região fictícia e dados simulados**. Os números mostrados no site **não são observações NISAR** nem resultados reais. A disponibilidade de cenas NISAR para cada região e data **ainda precisa ser confirmada**.

## Apresentação do site

Apresentação de 20 slides que explica cada página do site, com fotos do site publicado.

- [Abrir em PDF](docs/apresentacao/Apresentacao-Site-Solucoes-NISAR.pdf)
- [Baixar em PowerPoint (.pptx)](docs/apresentacao/Apresentacao-Site-Solucoes-NISAR.pptx)

| Capa | Demonstração | Ranking |
|---|---|---|
| ![Capa da apresentação](docs/apresentacao/slide-01.png) | ![Slide da demonstração do SAR FloodWatch](docs/apresentacao/slide-11.png) | ![Slide de comparação e ranking](docs/apresentacao/slide-08.png) |

## Vídeo do site

Vídeo narrado de 2 min 15 s que percorre as páginas do site.

[![Vídeo do site Soluções NISAR](docs/video/capa-video.png)](docs/video/Video-Site-Solucoes-NISAR.mp4)

[Assistir ou baixar o vídeo (MP4)](docs/video/Video-Site-Solucoes-NISAR.mp4)

## Sumário

- [Apresentação do site](#apresentação-do-site)
- [Vídeo do site](#vídeo-do-site)
- [O desafio](#o-desafio)
- [Por que radar (SAR)](#por-que-radar-sar)
- [Páginas do site](#páginas-do-site)
- [As 10 propostas](#as-10-propostas)
- [Como o ranking é calculado](#como-o-ranking-é-calculado)
- [Proposta principal: SAR FloodWatch](#proposta-principal-sar-floodwatch)
- [Fontes de dados](#fontes-de-dados)
- [Como rodar localmente](#como-rodar-localmente)
- [Testes](#testes)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Publicar no GitHub Pages](#publicar-no-github-pages)
- [Uso responsável e limitações](#uso-responsável-e-limitações)
- [Próximos passos](#próximos-passos)
- [Licença](#licença)

## O desafio

O desafio *Dancing with the SARs* do NASA Space Apps Challenge 2026 pede uma solução que use dados da missão NISAR para **identificar, analisar e comunicar mudanças na superfície da Terra**. Este projeto avalia dez caminhos antes de escolher um, em vez de escolher pela aparência ou pela complexidade técnica.

## Por que radar (SAR)

| Vantagem | Limitação |
|---|---|
| Enxerga através de nuvens, fumaça e à noite | A imagem tem ruído granulado (*speckle*) |
| Bandas L e S penetram parte da vegetação | Brilho depende do ângulo e da geometria da órbita |
| Revisita regular permite séries temporais | Chuva e umidade do solo mudam o sinal |
| Interferometria (InSAR) mede deformações de centímetros | Relevo gera sombra e distorção de radar |
| Água lisa aparece escura, fácil de separar | Mata alagada aparece clara (dupla reflexão) |

Uma mudança no brilho do radar **não prova a causa** (desmatamento, fogo, colheita etc.). Por isso, cada proposta indica como confirmar o resultado com outra fonte.

## Páginas do site

| Página | Conteúdo | Parte do prompt |
|---|---|---|
| [`index.html`](index.html) | Três caminhos priorizados, resumo da missão e análise das 10 perguntas do desafio | A |
| [`solucoes.html`](solucoes.html) | As 10 propostas com filtros por tema e ficha completa (20 itens), exemplo prático e MVP | B a E |
| [`comparacao.html`](comparacao.html) | Tabela com 10 critérios, pesos ajustáveis e ranking dinâmico | F e G |
| [`top3.html`](top3.html) | Detalhamento das três melhores e por que as outras sete ficaram abaixo | H |
| [`floodwatch.html`](floodwatch.html) | Demonstração interativa simulada, MVP, estrutura do repositório e plano de 48 h | I |
| [`dados.html`](dados.html) | Fontes de dados, fluxo de processamento SAR, IA, mapa das regiões e glossário | C e K |
| [`apresentacao.html`](apresentacao.html) | 10 slides (setas do teclado) e roteiro oral de 3 minutos | J |

Um link direto para uma ficha usa o número da proposta, por exemplo `solucoes.html#s2` abre o SAR FloodWatch.

## As 10 propostas

Ordem do ranking com os pesos padrão:

| # | Proposta | Tema | Região de estudo | Produto NISAR principal | Nota |
|---|---|---|---|---|---|
| 1 | **SAR FloodWatch** | Água | Pantanal – Rio Paraguai (Cáceres–Corumbá) | L2 GCOV | 4,58 |
| 2 | **ForestPulse SAR** | Floresta | Amazônia – arco do desmatamento | L2 GCOV | 4,30 |
| 3 | **EarthChange Explorer** | Educação | Pantanal, Amazônia, Maceió, Atafona e região polar | L2 GCOV | 4,17 |
| 4 | WetlandPulse | Água | Pantanal, Mamirauá e manguezais do Maranhão | L2 GCOV | 3,90 |
| 5 | FireScar SAR | Fogo | Pantanal e Chapada dos Veadeiros | L2 GCOV | 3,77 |
| 6 | GroundShift | Solo | Maceió (AL) – subsidência | L2 GUNW | 3,65 |
| 7 | AgroRadar | Agricultura | Sorriso e Lucas do Rio Verde (MT) | L2 GCOV | 3,63 |
| 8 | CoastLine SAR | Costa | Atafona (RJ) e Baía de Guanabara | L2 GCOV | 3,55 |
| 9 | ChangeAI SAR | IA | MATOPIBA (Cerrado) | L2 GCOV | 3,48 |
| 10 | IceWatch NISAR | Gelo | Andes Patagônicos e Península Antártica | L2 GCOV e GOFF | 3,38 |

Cada ficha traz: problema, contexto, objetivos, público, região, dados, produtos NISAR, metodologia, tecnologias, funcionalidades, arquitetura, diferencial, benefícios, limitações, riscos, complexidade, viabilidade, expansão, exemplo prático e MVP de 48 horas com alternativa caso não haja dados NISAR.

## Como o ranking é calculado

Cada proposta recebe notas de 1 a 5 em dez critérios. Sete entram na nota final, com estes pesos padrão:

| Critério | Peso |
|---|---|
| Adequação ao desafio | 20% |
| Viabilidade técnica | 20% |
| Disponibilidade de dados | 15% |
| Impacto (média de ambiental e social) | 15% |
| Visualização | 10% |
| Originalidade | 10% |
| Escalabilidade | 10% |

```text
nota final = Σ (nota do critério × peso) ÷ Σ pesos
```

"Complexidade" e "Uso de IA" aparecem na tabela, mas não entram na conta: a complexidade já pesa na viabilidade, e usar IA não é um objetivo por si só. Na página de comparação os pesos podem ser mudados e o ranking é recalculado na hora.

As notas são **avaliações da equipe**, com justificativa na própria página, não medições.

## Proposta principal: SAR FloodWatch

**Problema:** as cheias do Pantanal e de outras regiões mudam rápido, e nuvens costumam esconder a área nas imagens ópticas justamente na estação chuvosa.

**Método:**

1. Baixar duas cenas comparáveis (mesma órbita e geometria): uma na estiagem e outra na cheia.
2. Converter o retroespalhamento para decibéis (dB) e reduzir o *speckle* com um filtro.
3. Separar água de terra com um limiar (manual ou automático pelo método de Otsu).
4. Comparar as máscaras: água nas duas datas, nova área inundada e água que recuou.
5. Calcular a área em km², a variação percentual e a população na nova área inundada.
6. Validar com outra fonte (Sentinel-2, OPERA DSWx, réguas da ANA).

**Demonstração no site:** comparador deslizante seca × cheia, controles de nível da cheia, limiar e filtro, histograma, indicadores e precisão/revocação. A demonstração mostra de propósito uma limitação real: a **mata alagada** fica clara no radar e escapa do limiar simples, por isso a revocação fica abaixo de 100%.

**Plano de 48 horas:**

| Horas | Etapa |
|---|---|
| 0–6 | Planejamento, escolha da região e confirmação das cenas |
| 6–16 | Download e preparação dos dados |
| 16–28 | Desenvolvimento da classificação e do mapa |
| 28–38 | Testes e validação |
| 38–48 | Entrega: vídeo, slides e publicação |

**Se não houver cenas NISAR:** usar Sentinel-1 RTC ou OPERA DSWx-S1, ou trocar para a cheia do Rio Grande do Sul em maio de 2024.

## Fontes de dados

| Fonte | Uso |
|---|---|
| [NASA Earthdata Search](https://search.earthdata.nasa.gov/) | Busca de produtos NISAR e OPERA |
| [ASF Vertex](https://search.asf.alaska.edu/) | Busca e download de cenas SAR |
| [NISAR – JPL](https://nisar.jpl.nasa.gov/) | Documentação da missão e dos produtos |
| [Copernicus Data Space](https://dataspace.copernicus.eu/) | Sentinel-1 e Sentinel-2 |
| [USGS EarthExplorer](https://earthexplorer.usgs.gov/) | Landsat e modelos de elevação |
| [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/) | Focos de calor (validação de fogo) |
| [INPE TerraBrasilis](https://terrabrasilis.dpi.inpe.br/) | PRODES e DETER (validação de desmatamento) |
| [MapBiomas](https://mapbiomas.org/) | Uso e cobertura do solo |
| [IBGE](https://www.ibge.gov.br/) e [WorldPop](https://www.worldpop.org/) | População |
| [ANA HidroWeb](https://www.snirh.gov.br/hidroweb/) | Níveis dos rios |

A página `dados.html` tem um exemplo em Python com a biblioteca `asf_search` para procurar cenas.

## Como rodar localmente

O site é estático (HTML, CSS e JavaScript puro, sem build). Os scripts usam módulos ES, então abra por um servidor local, não com duplo clique no arquivo:

```bash
git clone https://github.com/monica1602/Solucoes-NISAR.git
cd Solucoes-NISAR
python3 -m http.server 8000
# abrir http://localhost:8000
```

O mapa da página de dados carrega Leaflet e OpenStreetMap da internet. O resto funciona sem conexão.

## Testes

Precisa do Node.js 18 ou mais recente:

```bash
node --test tests/*.test.mjs
```

Os testes conferem os pesos, o ranking padrão, as notas (1 a 5), o gerador da cena simulada, o filtro de *speckle*, o limiar de Otsu, o histograma e o cálculo de áreas e variação.

## Estrutura do repositório

```text
Solucoes-NISAR/
├── index.html            # início
├── solucoes.html         # 10 propostas e ficha completa
├── comparacao.html       # notas, pesos e ranking
├── top3.html             # 3 melhores
├── floodwatch.html       # demonstração e MVP
├── dados.html            # fontes, método, mapa e glossário
├── apresentacao.html     # 10 slides
├── css/estilo.css        # visual de todas as páginas
├── js/
│   ├── solucoes.js       # conteúdo e notas das 10 propostas
│   ├── motor.js          # ranking e simulação SAR (sem acesso à página)
│   ├── layout.js         # menu e rodapé comuns
│   └── pagina-*.js       # código de cada página
├── tests/motor.test.mjs  # testes do motor
├── docs/apresentacao/    # slides do site (PDF e PowerPoint)
├── docs/video/           # vídeo narrado do site (MP4)
├── package.json
├── .nojekyll             # GitHub Pages sem Jekyll
└── LICENSE
```

## Como editar o conteúdo

- **Texto ou notas de uma proposta:** edite o item correspondente em `js/solucoes.js`. O ranking, a tabela e as fichas se atualizam sozinhos.
- **Pesos padrão do ranking:** `PESOS_PADRAO` em `js/motor.js`. Se mudar os pesos ou as notas, atualize também o teste do ranking padrão em `tests/motor.test.mjs`.
- **Itens do menu:** `PAGINAS` em `js/layout.js`.
- **Cores e visual:** variáveis no início de `css/estilo.css`.

Depois de editar, rode os testes e confira as páginas no navegador.

## Publicar no GitHub Pages

1. No GitHub, abra o repositório → **Settings** → **Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)` → **Save**.
3. Em 1 a 2 minutos o site fica em https://monica1602.github.io/Solucoes-NISAR/.

Cada merge na `main` atualiza o site automaticamente.

## Uso responsável e limitações

- Os números da demonstração do FloodWatch são **fictícios**.
- A disponibilidade de cenas NISAR (datas, modos, polarizações) **precisa ser confirmada** no ASF Vertex ou no Earthdata Search antes de fechar o estudo de caso.
- Mudança no radar indica que algo mudou, não a causa. Desmatamento, fogo e colheita precisam de confirmação por outra fonte (PRODES/DETER, FIRMS, Sentinel-2).
- Para modelos de IA, o site recomenda rótulos de referência, separação de treino e teste, métricas (precisão, revocação, F1) e mapa de incerteza.
- As notas do ranking são avaliações subjetivas da equipe.

## Próximos passos

1. Confirmar cenas NISAR comparáveis para o Pantanal no período escolhido.
2. Trocar a cena simulada por dados reais (ou Sentinel-1 RTC como alternativa).
3. Validar a máscara de água com Sentinel-2 ou OPERA DSWx.
4. Gravar o vídeo e finalizar os slides.

## Licença

[MIT](LICENSE).
