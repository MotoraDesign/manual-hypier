# Kit de assets · como montar para qualquer marca

Guia para o time montar a pasta de arquivos de uma marca nova e subir no manual, sem precisar mexer em código.

**A regra de ouro:** o manual procura cada imagem por um **nome fixo**. Se o arquivo tiver o nome e a pasta certos, ele aparece no lugar certo. Se faltar, aparece um placeholder cinza e nada quebra.

---

## Regras gerais

- **Nomes:** tudo em minúsculas, sem acento, sem espaço e sem cedilha. Use hífen: `horizontal-positivo.svg`, não `Horizontal Positivo.svg`.
- **Extensão:** use exatamente a da lista (`.svg`, `.jpg`, `.png`). Um `.png` no lugar de um `.svg` não aparece.
- **Números com dois dígitos:** `foto-01.jpg`, não `foto-1.jpg`.
- **SVG:** contornos convertidos (sem texto vivo), sem fundo e com margem mínima. Exporte pelo Illustrator com "Export As → SVG".
- **Fotos (JPG):** até 2.000 px no lado maior e até 500 KB. Use "Export for Web" com qualidade de 70 a 80%.
- **PNG (exemplos de peças):** até 2.000 px e até 1 MB.
- **Peso total:** até 3 MB por arquivo. Vídeos e arquivos abertos (AI, PSD, INDD) não vão no manual; use um link do Drive.
- **Deixe de fora o que não existe.** Se a marca não tem assinatura com tagline, por exemplo, não crie o arquivo e avise quem edita o `brand.js` para remover essa versão.

---

## Estrutura da pasta

Monte uma pasta `assets` no computador com exatamente estas subpastas:

```
assets/
  logos/
    assinaturas/
      pacotes/
  fonts/
  fotos/
    aplicacao/
    arquitetura/
    dress-code/
    produto/
  diagramas/
    alinhamento/
    figura-fundo/
    grafismos/
    grid/
      formatos/
    reducao/
  events/
  submarcas/        (só se a marca tiver sub-marcas)
```

---

## 1. Logos · `assets/logos/`

| Arquivo | O que é | Onde aparece |
|---|---|---|
| `logo-principal.svg` | assinatura principal | menu lateral, capa |
| `logo-simplificada.svg` | versão reduzida | capa e Assinaturas |
| `logo-negativo.svg` | principal em branco | fundos escuros |
| `simbolo.svg` | só o símbolo | ícone da aba do navegador |

### Assinaturas · `assets/logos/assinaturas/`

Cada versão da assinatura tem **3 arquivos**: principal (a versão oficial da marca), positivo (100% preto) e negativo (100% branco).

| Versão | Arquivos |
|---|---|
| Horizontal | `horizontal-principal.svg` · `horizontal-positivo.svg` · `horizontal-negativo.svg` |
| Horizontal com tagline | `horizontal-tagline-principal.svg` · `horizontal-tagline-positivo.svg` · `horizontal-tagline-negativo.svg` |
| Vertical | `vertical-principal.svg` · `vertical-positivo.svg` · `vertical-negativo.svg` |
| Vertical com tagline | `vertical-tagline-principal.svg` · `vertical-tagline-positivo.svg` · `vertical-tagline-negativo.svg` |
| Símbolo | `simbolo-principal.svg` · `simbolo-positivo.svg` · `simbolo-negativo.svg` |

**Cores extras (opcional).** Se a marca tiver outras versões de cor, use o nome da cor no lugar de `principal`:

```
horizontal-roxo.svg   horizontal-laranja.svg   horizontal-rosa-claro.svg
```

O manual publicado encontra essas cores sozinho e cria um botão para cada uma (Roxo, Laranja, Rosa claro), ao lado de Colorida, Positivo e Negativo. Use o mesmo nome de cor em todas as assinaturas. Se uma assinatura não tiver aquela cor, aparece um placeholder.

### Pacotes de download · `assets/logos/assinaturas/pacotes/`

Um `.zip` por versão e formato, com todas as cores dentro. Esses arquivos alimentam os botões de download.

```
horizontal-svg.zip           horizontal-png.zip           horizontal-pdf.zip
horizontal-tagline-svg.zip   horizontal-tagline-png.zip   horizontal-tagline-pdf.zip
vertical-svg.zip             vertical-png.zip             vertical-pdf.zip
vertical-tagline-svg.zip     vertical-tagline-png.zip     vertical-tagline-pdf.zip
simbolo-svg.zip              simbolo-png.zip              simbolo-pdf.zip
```

O botão "Baixar todas as versões" monta o pacote completo sozinho, então não precisa de arquivo para ele.

---

## 2. Fontes · `assets/fonts/`

| Arquivo | O que é |
|---|---|
| `fonte-display.zip` | família de títulos, para download |
| `fonte-display-licenca.txt` | licença ou link da fundição |
| `fonte-texto.zip` | família de texto corrido, para download |
| `fonte-texto-licenca.txt` | licença ou link |
| `fonte-sub-marca.zip` + `fonte-sub-marca-licenca.txt` | só se a marca tiver sub-marcas |

Para o manual **exibir** os textos na fonte da marca, inclua também os arquivos **soltos** de cada peso (o navegador não lê fonte dentro de ZIP), em `.woff2` (preferível), `.ttf` ou `.otf`. Use o mesmo formato para todos os pesos de uma família e siga este padrão de nome:

```
display-800.woff2      texto-400.woff2      texto-700.woff2
```

Esses arquivos precisam ser registrados no `brand.js` (veja "Dados da marca", no fim deste guia). Se a fonte for do Google Fonts, não precisa de arquivo: basta o link.

Atenção à licença: só publique o `.zip` da fonte se a licença permitir distribuição. Se não permitir, deixe só o `-licenca.txt` com o link da fundição.

---

## 3. Fotos · `assets/fotos/`

| Arquivo | Onde aparece |
|---|---|
| `conceito-destaque.jpg` | Expressão visual → Conceito (logo aplicado, imagem grande) |
| `persona.jpg` | Personalidade → Brand persona |
| `foto-01.jpg` a `foto-06.jpg` | galerias de imagem do Posicionamento |
| `tratamento/tratamento-01.jpg` ... | Layouts → Uso de imagens (4:5, 1200 × 1500), um por item de `brand.js → imagens` |
| `slogan-fundo.jpg` | opcional: fundo do quadro do slogan |
| `aplicacao/aplicacao-foto-01.jpg`, `-02.jpg` | Aplicação da marca → Sobre fotos (foto clara e foto escura) |
| `arquitetura/arquitetura-01.jpg` a `-03.jpg` | Experiência → Arquitetura e ambientes |
| `produto/produto-01.jpg` a `-03.jpg` | Experiência → Características |
| `dress-code/dress-code-01.jpg` a `-03.jpg` | Cultura → Dress code |

Formato horizontal (3:2 ou 16:9) para todas, menos `persona.jpg`, que funciona melhor vertical ou quadrada.

---

## 4. Diagramas · `assets/diagramas/`

São as imagens técnicas montadas no Illustrator a partir do logo da marca. Use SVG em todos.

### Grid e arejamento · `diagramas/grid/`
Para cada versão da assinatura, **2 arquivos**:
```
horizontal-grid.svg           horizontal-arejamento.svg
horizontal-tagline-grid.svg   horizontal-tagline-arejamento.svg
vertical-grid.svg             vertical-arejamento.svg
vertical-tagline-grid.svg     vertical-tagline-arejamento.svg
simbolo-grid.svg              simbolo-arejamento.svg
```

### Redução · `diagramas/reducao/`
Um por versão: `horizontal-reducao.svg`, `horizontal-tagline-reducao.svg`, `vertical-reducao.svg`, `vertical-tagline-reducao.svg`, `simbolo-reducao.svg`.

### Alinhamento · `diagramas/alinhamento/`
Para cada versão, **4 exemplos**: preferencial, secundário e dois indevidos.
```
horizontal-preferencial.svg   horizontal-secundario.svg
horizontal-indevido-1.svg     horizontal-indevido-2.svg
```
Repita o padrão para `horizontal-tagline-`, `vertical-`, `vertical-tagline-` e `simbolo-`.

### Usos indevidos · direto em `diagramas/`
Dois exemplos (a e b) por erro:
```
uso-incorreto-01a.svg   uso-incorreto-01b.svg
uso-incorreto-02a.svg   uso-incorreto-02b.svg
uso-incorreto-03a.svg   uso-incorreto-03b.svg
```
Para ter mais erros, continue a numeração (`04a`, `04b`…) e avise quem edita os textos para incluir o título de cada um.

### Figura e fundo · `diagramas/figura-fundo/`
`correto-01.svg` a `correto-03.svg` e `indevido-01.svg` a `indevido-03.svg`.

### Elementos gráficos · `diagramas/grafismos/`
A ordem dos elementos em `content/brand.js → elementos.itens` define o número (01, 02...). Detalhes no LEIA-ME da pasta.
| Arquivo | O que é | Formato |
|---|---|---|
| `elemento-01.svg` | visão geral do elemento 01 (só com o nome) | 800 × 800, com fundo |
| `elemento-01-correto-01.svg` ... | exemplos corretos do elemento 01, um por legenda | 800 × 1000 (4:5) |
| `elemento-01-indevido-01.svg` ... | exemplos a evitar do elemento 01, um por legenda | 800 × 1000 (4:5) |
| `composicao-01.svg` ... | (opcional) composição geral | 800 × 1000 (4:5) |
| `correto-01.svg` / `indevido-01.svg` ... | (opcional) exemplos gerais, sem separar por elemento | 800 × 1000 (4:5) |

### Grid para layouts
O grid **não é imagem**: o manual desenha os diagramas a partir de `brand.js → grid.estrutura`. Os exemplos vão só com o layout, sem o grid (o manual aplica o grid por cima), em `.webp` na resolução indicada (também aceita `.svg` com textos em contorno, `.jpg` ou `.png`).

| Arquivo | Onde aparece | Formato |
|---|---|---|
| `diagramas/layouts/layout-quadrado-01` ... (mín. 3) | Grid para layouts → Exemplos por formato | 1080 × 1080 (1:1) |
| `diagramas/layouts/layout-retrato-01` ... (mín. 2) | idem | 1080 × 1350 (4:5) |
| `diagramas/layouts/layout-vertical-01` ... (mín. 3) | idem | 1080 × 1920 (9:16) |
| `diagramas/layouts/layout-horizontal-01` ... (mín. 3) | idem | 1920 × 1080 (16:9) |
| `diagramas/layouts/layout-banner-01` ... (mín. 2) | idem | 1584 × 396 (4:1) |
| `diagramas/layouts/layout-indevido-01.svg` ... | Grid para layouts → Aplicações a evitar | 800 × 1000 (4:5) |
| `diagramas/layouts/proporcao-01.svg` ... | Grid para layouts → Proporção da marca | 1600 × 900 (16:9), com as cotas |

---|---|
| `diagramas/grid-modular.svg` | Layouts → Grid (estrutura base) |
| `diagramas/grid/formatos/grid-quadrado.svg` | adaptação para formato quadrado |
| `diagramas/grid/formatos/grid-vertical.svg` | formato vertical (post 4:5) |
| `diagramas/grid/formatos/grid-stories.svg` | formato stories (9:16) |
| `diagramas/grid/formatos/grid-horizontal.svg` | formato horizontal (16:9) |
| `diagramas/grid/formatos/grid-a4.svg` | impresso A4 |
| `diagramas/layouts/layout-correto-01.svg` ... / `layout-indevido-01.svg` ... | Layouts → Grid para layouts: exemplos (4:5, 800 × 1000), um por legenda de `brand.js → grid` |
| `diagramas/layouts/proporcao-01.svg` ... | Layouts → Grid para layouts: proporção da marca com outros elementos (16:9, 1600 × 900) |

---

## 5. Exemplos de layouts

A página Exemplos se monta sozinha: reúne, por formato e com botão de baixar, os exemplos de **Grid para layouts**, os exemplos corretos de **Figura e fundo** e os exemplos corretos de **Elementos gráficos** (sem repetir arquivos). Não há arquivo próprio para subir. Peças extras, que não aparecem em outra página, entram em `brand.js → exemplos.extras = [{ src, w, h }]`.

**Mockups** · `assets/mockups/mockup-01.webp`, `02`... (só aparecem nessa página, em carrossel). Uma legenda por imagem em `brand.js → exemplos.mockups`. WebP com cerca de 1600 px de largura, proporção livre, sem anotações de prancheta. Dá para ir adicionando ao longo do tempo.

---

## 5b. Templates · `assets/templates/` (opcional)

`templates-svg.zip`: um único arquivo com todos os templates editáveis em SVG, baixado em Recursos → Downloads. Caminho em `brand.js → downloads.templates`. Sem essa linha, o bloco some.

**Elementos gráficos em Downloads** · `assets/elementos/`: um .zip por elemento e formato (`<id>-svg.zip`, `<id>-png.zip`, `<id>-eps.zip`), com todas as peças e cores, sem fundo. O id vem de `brand.js → elementos.itens[].pacote`. Elemento sem pacote baixa só o SVG da página Elementos.

---

## 6. Sub-marcas · `assets/submarcas/` (só se existirem)

Use o nome da sub-marca sem acento como prefixo (ex.: `produto-a`):

| Arquivo | O que é |
|---|---|
| `<nome>-principal.svg` · `<nome>-principal-negativa.svg` | assinatura principal |
| `<nome>-simplificada.svg` · `<nome>-simplificada-negativa.svg` | assinatura simplificada |
| `<nome>-aplicacao-01.png` · `<nome>-aplicacao-02.png` | exemplos aplicados |
| `nivel-2-grid.svg` | grid de construção das assinaturas do nível 2 |

Como os nomes das sub-marcas mudam a cada marca, eles também precisam ser cadastrados no conteúdo.

---

## Como subir no manual

1. Monte a pasta `assets` completa no computador, seguindo este guia.
2. No GitHub, abra o repositório da marca (ex.: `MotoraDesign/manual-nome-da-marca`).
3. Abra o endereço de upload, que já aponta para a pasta certa:
   `https://github.com/MotoraDesign/<repositorio>/upload/main/assets`
4. Confira se o topo da página mostra `<repositorio> / assets /`.
5. Arraste as **subpastas** (`logos`, `fotos`, `diagramas`…), não a pasta `assets` inteira.
6. Arquivos com o mesmo nome **substituem** os placeholders automaticamente.
7. Clique em **Commit changes**. O site atualiza em cerca de 1 minuto.

**Limite de 100 arquivos por envio.** Se passar disso, suba em rodadas: primeiro `logos` e `fonts`, depois `fotos`, depois `diagramas`, e por fim `events` e `submarcas`.

**Imagens pontuais** (trocar uma foto, por exemplo) podem ser trocadas direto pelo painel, no modo edição, sem passar pelo GitHub.

---

## Dados da marca (`content/brand.js`)

Os arquivos sozinhos não mudam **cores, nomes de fonte nem a lista de assinaturas**. Esses dados ficam no `content/brand.js` e são preenchidos pelo **Painel de manuais → Dados da marca**, no card do manual: um formulário que grava o arquivo sozinho, sem mexer em código.

No formulário, trocar o HEX de uma cor atualiza essa cor em todo o manual. RGB e CMYK são calculados sozinhos; corrija com os valores oficiais, se houver.

Use esta ficha para reunir os dados antes:

```
NOME DA MARCA (grafia oficial):
TAGLINE:
SLOGAN:

CORES PRINCIPAIS (nome · HEX · RGB · CMYK · Pantone):
1.
2.
3.
CORES DE APOIO:
NEUTRAS (incluir preto e branco):

FONTE DE TÍTULOS (nome · pesos usados · link da fundição):
FONTE DE TEXTO (nome · pesos usados · link da fundição):
FONTE DE SUB-MARCAS (se houver):

ASSINATURAS QUE EXISTEM (marque):
[ ] horizontal  [ ] horizontal com tagline  [ ] vertical  [ ] vertical com tagline  [ ] símbolo
TAMANHO MÍNIMO de cada uma (impresso em mm · digital em px):

TEM SUB-MARCAS? (sim/não) Se sim, nomes e nível de cada uma:
```

Textos de posicionamento, cultura, personalidade etc. **não** precisam de ficha: são preenchidos direto no modo edição pelo painel.

---

## Checklist final

- [ ] Todos os nomes de arquivo sem acento, sem espaço e em minúsculas
- [ ] Logos e diagramas em SVG, com contornos convertidos
- [ ] Fotos em JPG, até 2.000 px e 500 KB
- [ ] As 3 cores de cada assinatura (principal, positivo, negativo)
- [ ] Pacotes `.zip` de download, um por versão e formato
- [ ] Fontes: `.zip` + licença (+ `.woff2` para exibir no manual)
- [ ] Ficha de dados preenchida e passada para o `brand.js`
- [ ] Versões que não existem avisadas, para remover do `brand.js`
- [ ] Manual aberto no navegador para conferir se não sobrou placeholder cinza
