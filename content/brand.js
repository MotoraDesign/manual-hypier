/* ============================================================
   CONTEÚDO · brand.js — ÚNICO lugar com dados da marca.
   O motor (engine/) lê tudo daqui. Ao duplicar o template,
   comece por este arquivo. Ver TEMPLATE.md.
   Marca de exemplo: "aurora" (fictícia).
   ============================================================ */
window.BRAND = {
  /* ---- identidade ---- */
  name: 'Hypier',                       // grafia OFICIAL (respeite minúsculas/maiúsculas)
  article: 'a',                         // artigo antes do nome: 'a' (da marca), 'o' (do marca) ou '' (de marca)
  fullName: 'Hypier',           // nome completo / razão de uso institucional
  tagline: 'a Conect2B company',
  slogan: 'CRIAR É ATRAVESSAR O ÓBVIO',   // *palavra* = destaque na cor de acento
  manualTitle: 'Manual da marca',
  audience: 'Guia de uso exclusivo da equipe.',
  updatedAt: '',                        // opcional 'AAAA-MM-DD': fixa a data de "Última atualização". Vazio = automática.
  boldNameInText: true,                 // nome da marca em negrito no texto corrido
  meta: ['[preencher] Agência', 'Brandbook · mês/ano', 'Expressão visual · mês/ano'],
  sidebarFoot: ['Brandbook + Expressão visual'],   // linhas do rodapé do menu; o logo da agência (agency.logo) entra embaixo

  /* ---- cores da interface do manual ---- */
  ui: {
    primary: '#FFFFFF',   // títulos, nav ativa, fundos escuros
    accent: '#EF5329',    // rótulos, destaques, crumb
    ink: '#FFFFFF',       // texto
    paper: '#000000',     // fundo
    line: '',           // contornos de boxes e tabelas. Vazio = automático (ajusta ao fundo)
    guide: '#DD3BF9',          // linhas-guia (eixo pontilhado do Alinhamento). Vazio = cor de acento
  },

  /* ---- paleta (HEX/RGB/CMYK — sempre com copiar) ----
     principais: cores institucionais (se a marca é preto e branco, as duas entram aqui)
     neutras: OPCIONAL, não repita cores das principais. [] oculta o grupo (também dá pra ocultar em Módulos do projeto) */
  colors: {
    principais: [
      { name: 'Preto', hex: '#000000', rgb: '0, 0, 0', cmyk: '0, 0, 0, 100', pantone: 'Black 6C', use: 'principal' },
      { name: 'Branco', hex: '#FFFFFF', rgb: '255, 255, 255', cmyk: '0, 0, 0, 0', use: 'principal' },
  ],
    secundarias: [
      { name: 'Laranja', hex: '#EF5329', rgb: '239, 83, 41', cmyk: '0, 80, 90, 0', pantone: '172 C', use: 'apoio' },
      { name: 'Pink', hex: '#DD3BF9', rgb: '221, 59, 249', cmyk: '10, 75, 0, 5', pantone: '252 C', use: 'apoio' },
      { name: 'Rosa Claro', hex: '#FFC9FF', rgb: '255, 201, 255', cmyk: '0, 30, 0, 0', pantone: '243 C', use: 'apoio' },
      { name: 'Roxo', hex: '#470047', rgb: '71, 0, 71', cmyk: '65, 100, 35, 40', pantone: '261 C', use: 'apoio' },
  ],
    neutras: [],
    /* Figura e fundo (Expressão visual → Figura e fundo). Cores sempre em HEX da paleta acima.
       layouts: combinações por layout · impacto / denso: exemplos de combinações principais
       backgrounds: cores que podem ser fundo (vazio = todas)
       exemplos: legendas dos exemplos aplicados (imagens em assets/diagramas/figura-fundo/) */
    figuraFundo: {
      /* combinações de cores por layout, só com HEX da paleta acima. pct = proporção de cada cor (soma 100).
         "até X cores num mesmo layout" é automático (X = maior combinação). Ajustável no modo edição (balde na faixa). */
      layouts: [
        { colors: ['#000000', '#DD3BF9', '#FFFFFF'], pct: [60, 30, 10] },
        { colors: ['#470047', '#FFC9FF', '#FFFFFF'], pct: [60, 30, 10] },
        { colors: ['#FFFFFF', '#EF5329', '#000000'], pct: [60, 30, 10] },
        { colors: ['#FFC9FF', '#470047', '#DD3BF9'], pct: [60, 30, 10] },
      ],
      /* exemplos { bg, figure (grafismo), text, shape?, colors? }. O texto do bloco é automático (tirado do 1º exemplo); o campo text abaixo não é mais usado */
      impacto: {
        text: '[preencher] cores de fundo recomendadas e as cores de texto que funcionam sobre elas.',
        combos: [
          { bg: '#000000', figure: '#DD3BF9', text: '#FFFFFF' },
          { bg: '#470047', figure: '#EF5329', text: '#FFFFFF' },
          { bg: '#EF5329', figure: '#000000', text: '#470047' },
        ],
      },
      denso: {
        text: '[preencher] fundo claro com texto em cor escura da paleta.',
        combos: [
          { bg: '#FFFFFF', figure: '#FFC9FF', text: '#000000' },
          { bg: '#FFC9FF', figure: '', shape: 'none', text: '#470047', colors: ['#FFFFFF', '#470047'] },
        ],
      },
      minContrast: 3,   // combinações abaixo disso não aparecem em "Combinações possíveis"
      backgrounds: [],  // vazio = todas as cores da paleta
      overrides: {},    // { 'BG|FG': 'evitar' } para esconder uma combinação manualmente
      /* exemplos aplicados (imagens 4:5 em assets/diagramas/figura-fundo): ok = corretos, no = evite: um item por imagem, com a legenda ('' = sem legenda; dá pra adicionar no modo edição). Lista vazia oculta o grupo */
      exemplos: {
        ok: ['', '', '', ''],
        no: [],
      },
    },
    /* Aplicação da marca (Expressão visual → Aplicação da marca). TODOS os valores abaixo são PLACEHOLDER e variam por marca.
       Cores em HEX. Logo em duas cores = [cor do símbolo, cor do nome]; uma cor = mesmo HEX nas duas posições.
       A matriz decide sozinha o que é recomendado pelo contraste (minContrast para o nome, minSecondary para o símbolo).
       overrides: { 'FUNDO|SIMBOLO|NOME': 'ok' | 'no' } para decisões manuais. */
    /* Aplicação da marca: os quadros usam os arquivos da assinatura PRINCIPAL (a 1ª de signatures)
       em assets/logos/assinaturas: <principal>-principal.svg (Marca colorida), -positivo/-negativo,
       e uma versão por cor da paleta com o nome da cor (ex.: horizontal-rosa-claro.svg → Monocromática).
       Fundos = cores da paleta. Recomendada/não recomendada sai do contraste; ajuste no modo edição. */
    aplicacao: {
      minContrast: 3,      // contraste mínimo da cor da assinatura sobre o fundo
      minSecondary: 1.8,   // em assinaturas de mais de uma cor: mínimo da cor de menor contraste
      /* importante: aparece logo depois de Positivo e negativo. Vazio ('') oculta o aviso */
      importante: '[preencher] Observação importante, se houver (ex.: versões claras sobre fundos escuros com compensação óptica de espessura).',
      textos: {
        colorido: 'Abaixo, combinações de cor de assinatura e cor de fundo recomendadas e não recomendadas, dentro da paleta de cor da marca.',
        pn: 'Abaixo, a versão positiva (preta) e a negativa (branca) da marca.',
      },
      foraPaleta: {
        texts: ['Para aplicações sobre fundos fora da paleta de cor, utilize a versão positiva ou negativa da marca, levando sempre em consideração os contrastes.'],
        /* cores fora da paleta: claras recebem a versão positiva (preta), escuras a negativa (branca) — escolha automática pelo contraste */
        exemplos: [
          { bg: '#8B74E0' }, { bg: '#CC8A2E' }, { bg: '#5FD068' }, { bg: '#3AD6F0' }, { bg: '#C46FC8' }, { bg: '#F2CC4A' },
          { bg: '#1E2A5A' }, { bg: '#1F4D3A' }, { bg: '#5A1E2E' }, { bg: '#0F4C5C' }, { bg: '#4A2C1A' }, { bg: '#2E3A1F' },
        ],
      },
      /* fotos: uma foto do estilo fotográfico da marca (fica em P&B com véus 70% preto e branco) */
      fotos: {
        texts: ['Sobre fotos, utilize a versão da marca em preto ou branco, escolhendo a de maior contraste com a área da imagem onde a marca será aplicada.'],
        photo: 'assets/fotos/aplicacao/aplicacao-foto.jpg',
      },
    },
    /* Cores por produto / serviço / iniciativa (opcional).
       groups: [{ label, note?, palette: [{ name, hex, rgb, cmyk, use }] }]
       groups: null → usa as paletas de "themes" abaixo. groups: [] → oculta o bloco (também dá pra ocultar em Módulos do projeto). */
    porAplicacao: {
      title: 'Cores por produto, serviço ou iniciativa',
      intro: '',
      groups: [],
    },
  },

  /* ---- cores das sub-marcas (OPCIONAL: só marcas com arquitetura de sub-marcas) ----
     Cada sub-marca em content/sections-sub.js aponta para um id daqui (campo theme). group = nível, só referência. */
  themes: [
    {
      id: 'tema-institucional', label: 'aurora institucional', group: 'Nível 1 · Institucional',
      color: '#E2725B',
      palette: [
        { name: 'Terracota', hex: '#E2725B', rgb: '226, 114, 91', cmyk: '0, 50, 60, 11', use: 'principal' },
        { name: 'Terracota escuro', hex: '#B5503C', rgb: '181, 80, 60', cmyk: '0, 56, 67, 29', use: 'sobretom' },
      ],
    },
    {
      id: 'tema-a', label: 'produto/serviço A', group: 'Nível 2 · Produtos/serviços',
      color: '#DD3BF9',
      palette: [
        { name: 'Verde-água', hex: '#DD3BF9', rgb: '63, 167, 150', cmyk: '62, 0, 10, 35', use: 'principal' },
        { name: 'Verde-água escuro', hex: '#2A7A6C', rgb: '42, 122, 108', cmyk: '66, 0, 11, 52', use: 'sobretom' },
      ],
    },
    {
      id: 'tema-b', label: 'produto/serviço B', group: 'Nível 2 · Produtos/serviços',
      color: '#EF5329',
      palette: [
        { name: 'Âmbar', hex: '#EF5329', rgb: '242, 193, 78', cmyk: '0, 20, 68, 5', use: 'principal' },
        { name: 'Âmbar escuro', hex: '#C9952A', rgb: '201, 149, 42', cmyk: '0, 26, 79, 21', use: 'sobretom' },
      ],
    },
    {
      id: 'tema-c', label: 'iniciativa A', group: 'Nível 3 · Iniciativas',
      color: '#7B6CF6',
      palette: [
        { name: 'Violeta', hex: '#7B6CF6', rgb: '123, 108, 246', cmyk: '50, 56, 0, 4', use: 'principal' },
        { name: 'Violeta escuro', hex: '#5644C9', rgb: '86, 68, 201', cmyk: '57, 66, 0, 21', use: 'sobretom' },
      ],
    },
  ],

  /* ---- tipografia ----
     files: [{ src:'assets/fonts/arquivo-sem-acento.otf', weight:400, style:'normal' }]
     Sem arquivos, o manual usa o fallback. cssLinks: folhas externas opcionais (ex.: Google Fonts). */
  /* ---- Elementos gráficos ---- imagens em assets/diagramas/grafismos/: elemento-NN.svg e elemento-NN-correto/indevido-NN.svg (ver LEIA-ME) */
  elementos: {
    intro: 'são as formas, os selos, os mascotes e o padrão da marca',
    texto: 'Para compor layouts, são utilizadas as formas, selos, mascotes e o padrão da marca, conforme exemplificado abaixo.',
    itens: [
      {
        nome: 'Formas',
        pacote: 'formas',
        corretos: { texto: 'As formas podem ser aplicadas das seguintes maneiras:', itens: [
          'Sangradas em relação ao fundo e em escala bem maior que o mascote, caso apareçam simultaneamente.',
          'Inteiras na composição, como fundo para textos, observando sempre o contraste entre os elementos.',
          'Inteiras na composição, interagindo com fotos (e não como máscaras). As imagens devem ser aplicadas sempre em formas retangulares ou circulares.',
        ] },
        indevidos: { texto: 'A aplicação das formas fora do padrão estabelecido descaracteriza a identidade visual da Hypier. Abaixo, veja alguns exemplos indevidos.', itens: [
          'Não aplique mais de uma forma no layout.',
          'Não utilize as formas em tamanho similar ao mascote, ou seja, sem cobri-lo completamente.',
          'Não utilize as formas com contornos.',
        ] },
      },
      {
        nome: 'Selo',
        pacote: 'selo',
        corretos: { texto: 'Os selos podem ser aplicados das seguintes maneiras:', itens: [
          'Em layouts com poucos elementos, agregado à composição dos títulos.',
          'Em layouts com o mascote, sem outros títulos.',
          'Acompanhando o logo principal.',
        ] },
        indevidos: { texto: 'A aplicação dos selos fora do padrão estabelecido descaracteriza a identidade visual da Hypier. Abaixo, veja alguns exemplos indevidos.', itens: [
          'Não aplique mais de um selo nem crie layouts com muitos elementos.',
          'Não aplique os selos sem fundo (ou com o fundo da mesma cor do background do layout).',
          'Não utilize os selos como elemento focal e/ou em tamanhos muito grandes.',
        ] },
      },
      {
        nome: 'Mascote com pernas',
        pacote: 'mascote-pernas',
        uso: 'Os mascotes apresentam duas variações: com pernas e sem pernas.',
        corretos: { texto: 'Os mascotes com pernas devem ser aplicados seguindo os exemplos abaixo:', itens: [
          'Eles devem sempre estar com os pés em algum plano (recurso gráfico ou borda do layout).',
          'Sangrado no layout.',
          'Dentro das formas.',
        ] },
        indevidos: { texto: 'A aplicação dos mascotes fora do padrão estabelecido descaracteriza a identidade visual da Hypier. Abaixo, veja alguns exemplos indevidos.', itens: [
          'Não modifique a cor e o posicionamento original dos olhos dos mascotes. Os mascotes nunca devem ser aplicados na cor branca, rosa claro ou roxa.',
          'Não utilize mais de um mascote por layout.',
          'Não aplique os mascotes com pernas sem uma base (flutuantes).',
        ] },
      },
      {
        nome: 'Mascote sem pernas',
        pacote: 'mascote',
        uso: 'Os mascotes apresentam duas variações: com pernas e sem pernas.',
        corretos: { texto: 'Os mascotes sem pernas devem ser aplicados seguindo os exemplos abaixo:', itens: [
          'Acompanhando o título.',
          'Sangrado no layout, como se o mascote estivesse "espiando".',
          'Aplicado em layouts apenas com um título. A escala pode variar.',
        ] },
        indevidos: { texto: 'A aplicação dos mascotes fora do padrão estabelecido descaracteriza a identidade visual da Hypier. Abaixo, veja alguns exemplos indevidos.', itens: [
          'Não aplique mais de um mascote no layout.',
          'Não aplique textos em cima dos mascotes.',
          'Não aplique sombras ou traçados nos mascotes.',
        ] },
      },
      {
        nome: 'Padrão',
        uso: 'Os padrões criados a partir da repetição do logotipo devem ser aplicados de forma pontual, em layouts de grande impacto e sempre nas cores preto e branco.',
        corretos: { texto: 'Abaixo, alguns exemplos devidos:', itens: [
          'Fundo para aplicação de imagens na máscara redonda.',
          'Aplicação em negativo.',
          'Aplicação em metade da página.',
        ] },
        indevidos: { texto: 'A aplicação dos padrões fora das regras estabelecidas descaracteriza a identidade visual da Hypier. Abaixo, veja alguns exemplos indevidos.', itens: [
          'Não modifique a cor do padrão nem o utilize com o logotipo no mesmo layout. Os padrões devem ser aplicados sempre em preto e branco.',
          'Não aplique o padrão inclinado.',
          'Não aplique o padrão em proporções parecidas com o tamanho das fontes dos títulos.',
        ] },
      },
    ],
  },

  /* ---- Uso de imagens (Layouts → Uso de imagens): sem tratamento específico; usa as fotos de Direção de imagem ---- */
  imagens: {
    texto: 'As fotos devem ter as mesmas cores da paleta da marca, com cores vivas, bem iluminadas e saturadas.',
    itens: [1, 2].flatMap((n) => [1, 2, 3].map((k) => ({ titulo: '', desc: '', src: `assets/fotos/direcao/${n}-exemplo-0${k}.jpg` }))),
  },

  /* ---- Grid para layouts: grid de 10 colunas de ponta a ponta, margem de meia coluna (54 px) dentro delas.
     Exemplos em assets/diagramas/layouts/layout-<formato>-NN (ver LEIA-ME). Sem proporção (não há no manual original) ---- */
  grid: {
    estrutura: { tipo: 'colunas', colunas: 10, margem: 0.5, margemDentro: true, calha: 0 },
    destaque: '',
    formatos: [
      { id: 'quadrado', nome: 'Quadrado', w: 1080, h: 1080, uso: 'post de feed', exemplos: 3 },
      { id: 'retrato', nome: 'Retrato', w: 1080, h: 1350, uso: 'post vertical do feed', exemplos: 2 },
      { id: 'vertical', nome: 'Vertical', w: 1080, h: 1920, uso: 'stories e reels', exemplos: 3 },
      { id: 'horizontal', nome: 'Horizontal', w: 1920, h: 1080, uso: 'slides, vídeos e capas', exemplos: 3 },
      { id: 'banner', nome: 'Banner', w: 1584, h: 396, uso: 'capa de LinkedIn e banners de site', exemplos: 2 },
    ],
    indevidos: { texto: '', itens: [
      'Não aplique títulos longos com quebras e texto com a capitular vazia ao mesmo tempo.',
      'Não crie espaços entre as linhas do título.',
      'Não componha títulos com mais de 5 linhas e/ou crie composições com mais de dois eixos de alinhamento.',
    ] },
    proporcao: { itens: [] },
  },

  /* ---- Exemplos: layouts automáticos + mockups em assets/mockups/mockup-NN.webp ---- */
  exemplos: {
    mockups: ['Capa do Facebook', 'Apresentação institucional', 'Stories', 'Papel timbrado', 'Post no Instagram', 'Crachá', 'Caixa', 'Caixa aberta'],
    extras: [],
  },

  /* ---- Downloads: templates em SVG num .zip (assets/templates/templates-svg.zip). Sem a linha "templates", o bloco some ---- */
  downloads: { templates: { arquivo: 'assets/templates/templates-svg.zip', desc: 'Os 13 layouts de Grid para layouts em SVG editável (quadrado, retrato, vertical, horizontal e banner), num único .zip.' } },

  fonts: {
    /* download: arquivo ou .zip em assets/fonts/ · license: arquivo de licença ou URL do site da fundição. Vazio = botão desativado.
       importante: aviso em destaque (vazio oculta; também dá pra ocultar em Módulos do projeto) · weightNames: { 800: 'Black' } (padrão: Regular, Bold...)
       specimens: { peso: 'assets/fonts/display-800-especime.svg' } → fonte mostrada em imagem (quando a licença não permite web)
       system: etiqueta (ex.: 'Adobe Fonts') · link: página de download da fonte (a etiqueta vira o link)
       apoio: fontes alternativas para uso online (Google Slides, web): [{ for: 'display'|'text', family, role, system, link, weights, files }] */
     display: { system: 'Adobe Fonts', link: 'https://fonts.adobe.com/search?query=Antripoda', specimens: { 800: 'assets/fonts/display-800-especime.svg' }, weightNames: { 800: 'Bold' }, importante: 'Utilizada em títulos e destaques, aplicada sempre em caixa alta e com entrelinha igual ao tamanho da fonte.', family: 'ANTRIPODA CONDENSED', role: 'títulos', weights: [800], files: [
      { src: 'assets/fonts/display-800.ttf', weight: 800, style: 'normal' },
  ], fallback: '\'Trebuchet MS\', system-ui, sans-serif' },
    text:    { system: 'Adobe Fonts', link: 'https://fonts.adobe.com/search?query=Fractul', specimens: { 400: 'assets/fonts/texto-400-especime.svg', 700: 'assets/fonts/texto-700-especime.svg' }, importante: 'Pesos indicados para textos corridos, com entrelinha automática (120% do tamanho da fonte). Pode ser utilizada em materiais promocionais, cards de redes sociais, relatórios e documentos. A versão Regular deve ser usada para compor a mancha gráfica como um todo e a versão Bold para destaques pontuais.', family: 'Fractul', role: 'texto corrido', weights: [400, 700], files: [
      { src: 'assets/fonts/texto-400.ttf', weight: 400, style: 'normal' },
      { src: 'assets/fonts/texto-700.ttf', weight: 700, style: 'normal' },
  ], fallback: 'system-ui, -apple-system, \'Segoe UI\', sans-serif' },
    /* OPCIONAL: só para marcas com sub-marcas e orientações de arquitetura. Sem sub-marcas, apague esta linha (o box some da Tipografia). */
    apoio: [
      { for: 'display', family: 'Encode Sans Semi Condensed', download: 'assets/fonts/fonte-display.zip', license: 'assets/fonts/fonte-display-licenca.txt', role: 'títulos online', system: 'Google Fonts', link: 'https://fonts.google.com/specimen/Encode+Sans+Semi+Condensed', weights: [800], weightNames: { 800: 'Black' }, files: [{ src: 'assets/fonts/display-800.ttf', weight: 800, style: 'normal' }], fallback: 'sans-serif' },
      { for: 'text', family: 'Epilogue', download: 'assets/fonts/fonte-texto.zip', license: 'assets/fonts/fonte-texto-licenca.txt', role: 'texto online', system: 'Google Fonts', link: 'https://fonts.google.com/specimen/Epilogue', weights: [400, 700], files: [{ src: 'assets/fonts/texto-400.ttf', weight: 400, style: 'normal' }, { src: 'assets/fonts/texto-700.ttf', weight: 700, style: 'normal' }], fallback: 'sans-serif' },
    ],
    cssLinks: [],
  },

  /* ---- logos (caminhos relativos, nomes sem acento) ---- */
  logos: {
    principal: 'assets/logos/logo-principal.svg',
    simplificada: 'assets/logos/logo-simplificada.svg',
    negativo: 'assets/logos/logo-negativo.svg',
    simbolo: 'assets/logos/simbolo.svg',
    /* grafismos dos exemplos de Figura e fundo (escolhidos em "Editar amostra"): SVG de 1 cor, fundo transparente, recorte justo.
       Sem grafismo próprio, exporte o símbolo como grafismo-01.svg. Vazio = usa o símbolo. */
    grafismos: ['assets/logos/grafismo-01.svg', 'assets/logos/grafismo-02.svg'],
    sidebar: 'assets/logos/logo-principal.svg',
    favicon: 'assets/logos/simbolo.svg',
    /* símbolo em SVG inline com fill="currentColor": recolorido na assinatura padrão de newsletter.
       Funciona abrindo o index.html localmente (file://). Se vazio, usa máscara CSS de logos.simbolo. */
    simboloSvg: '<svg viewBox="35 107.5 186 41" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" transform="translate(35.209 107.656)" d="M160.651,0.161 C177.974,0.965 185.583,9.167 185.583,17.208 C185.583,27.983 172.145,40.688 149.317,40.688 C125.033,40.688 112.891,28.948 112.891,18.173 C112.891,11.740 116.776,8.524 123.091,6.272 C121.633,15.278 127.786,25.892 144.623,25.892 C156.279,25.892 168.908,21.068 160.651,0.161 Z M48.407,0.000 C52.941,0.000 72.206,3.538 72.206,17.208 C72.206,28.465 59.093,40.527 36.265,40.527 C13.599,40.527 0.000,29.430 0.000,17.047 C0.000,10.614 3.238,4.664 12.142,3.377 C7.933,18.816 20.237,25.731 33.998,25.731 C50.836,25.731 52.617,12.705 48.407,0.000Z"/></svg>',
    /* logo principal em SVG inline para os exemplos de Aplicação da marca.
       Troque os fills por style="fill:var(--c1)" (símbolo) e style="fill:var(--c2)" (nome) — o manual recolore sozinho.
       Se vazio, usa máscara CSS de logos.principal (uma cor só). */
  },

  /* ---- assinaturas (Expressão visual → Assinaturas) ----
     Cada uma tem 3 arquivos em signaturesDir: <id>-principal.svg, <id>-positivo.svg, <id>-negativo.svg.
     Remova as que a marca não tiver. A primeira é exibida em destaque.
     Em "use", {marca} é trocado automaticamente pelo nome da marca.
     Opcionais: minPrint (mm) e minDigital (px) → Redução (a referência, largura ou altura, fica em reduceBy); align → Alinhamento: { center|left|right: ['ok'|'no', 'Título'] }, na ordem de exibição (padrão: centro ✓ preferencial, esquerda ✓ secundária, direita ✕ não recomendada). */
  signaturesDir: 'assets/logos/assinaturas',
  signatureFormats: ['svg', 'png', 'pdf'],   // botões em Downloads; arquivos em <signaturesDir>/pacotes/<id>-<formato>.zip
  signaturesZip: '',   // opcional: caminho de um .zip pronto. Vazio = o manual monta o zip com todos os SVGs da pasta.
  reduceBy: 'largura',    // Redução: o tamanho mínimo é medido na 'largura' ou na 'altura' do logo
  signatures: [
      { id: 'horizontal', align: { center: ['ok', 'Preferencial'], left: ['ok', 'Secundária'], right: ['ok', 'Terciária'] }, label: 'Horizontal', use: 'A assinatura principal deve estar presente em todos os layouts corporativos, como contratos, timbrado, propostas para clientes, e em especial, materiais em que a marca vai ser apresentada pela primeira vez ou cujo público-alvo não está familiarizado com a {marca}.', minPrint: 15, minDigital: 50 },
      { id: 'horizontal-tagline', align: { center: ['ok', 'Preferencial'], left: ['ok', 'Secundária'], right: ['no', 'Não recomendada'] }, label: 'Horizontal com tagline', use: 'A assinatura com tagline reforça o posicionamento da {marca} junto ao nome. É a versão mais indicada para materiais institucionais e de apresentação, como capas, abertura de vídeos, site e peças de lançamento, em que há espaço suficiente para que a tagline seja lida com conforto. Evite em tamanhos reduzidos, quando a tagline perde a legibilidade.', minPrint: 20, minDigital: 100 },
      { id: 'simbolo', align: { center: ['ok', 'Preferencial'], left: ['ok', 'Secundária'], right: ['ok', 'Terciária'] }, label: 'Símbolo', use: 'O símbolo é uma opção de assinatura minimalista e funciona muito bem em layouts limpos ou sobre fundos complexos (como fotos). Ele é a versão mais indicada para aplicação em marca d\'água, assinaturas laterais em slides ou cards e outras mídias que exijam sua reprodução em tamanhos extremamente reduzidos (como no canto superior desse manual).', minPrint: 5, minDigital: 15 },
  ],

  /* ---- imagens de apoio ---- */
  images: {
    sloganBg: '',   // ex.: 'assets/fotos/slogan-fundo.jpg' (vazio = fundo na cor primária)
  },

  /* ---- modo edição (Área do administrador, link no rodapé da barra lateral) ----
     passwordHash: hash da senha. Senha padrão do template: motora-admin.
       Para trocar: abra o console do navegador no manual e rode  T.adminHash('nova-senha')  e cole o resultado aqui.
     repo / branch / path: onde publicar (path = pasta do manual dentro do repositório, vazio = raiz).
     O token do GitHub é informado no próprio manual e fica salvo só no navegador de quem publica. */
  admin: {
    passwordHash: '1f7589a3',
    repo: 'MotoraDesign/manual-hypier',        // ex.: 'motora/manual-aurora'
    branch: 'main',
    path: '',
  },

  /* ---- créditos ---- */
  agency: {
    name: 'Motora',
    /* logo da agência nos Créditos: branco para manual de fundo escuro, preto para fundo claro. White label: troque os arquivos ou apague a linha */
    logo: { branco: 'assets/agencia/logo-branco.svg', preto: 'assets/agencia/logo-preto.svg' },
    email: 'contato@motoradesign.com',
    date: 'Novembro/2026',
    contacts: ['contato@motoradesign.com', 'www.motoradesign.com', 'São Paulo - SP'],
    /* E-mail que recebe as referências enviadas pelo cliente (Território de marca → Repositório).
       Usa o serviço gratuito FormSubmit (formsubmit.co): no 1º envio chega um e-mail de ativação — clique em "Activate".
       Vazio = os links ficam salvos só no navegador do cliente. */
    refsEmail: 'contato@motoradesign.com',
  },
};
