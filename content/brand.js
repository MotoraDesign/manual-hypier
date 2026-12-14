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
  sidebarFoot: ['Brandbook + Expressão visual', '[preencher] Agência'],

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
          { bg: '#FFFFFF', figure: '#EF5329', text: '#000000' },
          { bg: '#FFFFFF', figure: '#DD3BF9', text: '#470047' },
          { bg: '#FFFFFF', figure: '#EF5329', text: '#470047' },
        ],
      },
      minContrast: 3,   // combinações abaixo disso não aparecem em "Combinações possíveis"
      backgrounds: [],  // vazio = todas as cores da paleta
      overrides: {},    // { 'BG|FG': 'evitar' } para esconder uma combinação manualmente
      exemplos: {
        ok: ['[preencher] Grafismo em X e texto em Y sobre fundo Z.', '[preencher] Grafismo em X e texto em Y sobre fundo Z.', '[preencher] Grafismo em X e texto em Y sobre fundo Z.'],
        no: ['[preencher] Não utilize elementos em X sobre fundo Y.', '[preencher] Não utilize texto em X sobre fundo Y: contraste insuficiente.', '[preencher] Não utilize X como cor de fundo.'],
      },
    },
    /* Aplicação da marca (Expressão visual → Aplicação da marca). TODOS os valores abaixo são PLACEHOLDER e variam por marca.
       Cores em HEX. Logo em duas cores = [cor do símbolo, cor do nome]; uma cor = mesmo HEX nas duas posições.
       A matriz decide sozinha o que é recomendado pelo contraste (minContrast para o nome, minSecondary para o símbolo).
       overrides: { 'FUNDO|SIMBOLO|NOME': 'ok' | 'no' } para decisões manuais. */
    aplicacao: {
      minContrast: 3,
      minSecondary: 1.8,
      destaques: [
        { label: 'Fundo areia', bg: '#F4F1EC', logos: [['#E2725B', '#000000'], ['#DD3BF9', '#14202E']] },
        { label: 'Fundo azul noite', bg: '#000000', logos: [['#E2725B', '#F4F1EC']] },
        { label: 'Fundo grafite', bg: '#14202E', logos: [['#EF5329', '#FFFFFF']] },
        { label: 'Fundo terracota', bg: '#E2725B', logos: [['#000000', '#14202E']] },
        { label: 'Fundo âmbar', bg: '#EF5329', logos: [['#E2725B', '#000000']] },
      ],
      backgrounds: ['#000000', '#14202E', '#E2725B', '#EF5329', '#DD3BF9', '#F4F1EC', '#FFFFFF'],
      pn: ['#000000', '#FFFFFF'],
      colorido: [['#E2725B', '#000000'], ['#E2725B', '#F4F1EC'], ['#EF5329', '#FFFFFF'], ['#DD3BF9', '#14202E']],
      mono: ['#000000', '#E2725B', '#EF5329', '#F4F1EC'],
      overrides: {},
      importante: '[preencher] Observação importante, se houver (ex.: versões claras sobre fundos escuros com compensação óptica de espessura). Deixe vazio para ocultar.',
      textos: {
        colorido: 'Abaixo, combinações de cor de assinatura e cor de fundo recomendadas e não recomendadas, dentro da paleta de cor da marca. [preencher] regra específica, se houver (ex.: qual parte da assinatura fica na cor de maior contraste).',
        pn: 'A versão positiva (preta) e a negativa (branca) da marca devem ser usadas quando [preencher].',
        mono: 'Nas aplicações monocromáticas, a marca é aplicada em uma única cor da paleta. [preencher] quando usar.',
      },
      foraPaleta: {
        texts: ['Para aplicações sobre fundos fora da paleta de cor, utilize a versão da marca em preto ou branco, levando sempre em consideração os contrastes.'],
        exemplos: [{ bg: '#8B74E0' }, { bg: '#CC8A2E' }, { bg: '#5FD068' }, { bg: '#3AD6F0' }, { bg: '#C46FC8' }, { bg: '#F2CC4A' }],
      },
      /* fotos: { photo, logo } — logo = cor da marca sobre a foto */
      fotos: {
        texts: ['Sobre fotos, utilize a versão da marca em preto ou branco, escolhendo a de maior contraste com a área da imagem onde a marca será aplicada.', 'Para raras aplicações em tons de cinza, utilize a versão positiva (preta) da marca.'],
        exemplos: [
          { photo: 'assets/fotos/aplicacao/aplicacao-foto-01.jpg', logo: '#FFFFFF' },
          { photo: 'assets/fotos/aplicacao/aplicacao-foto-02.jpg', logo: '#000000' },
        ],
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
  fonts: {
    /* download: arquivo ou .zip em assets/fonts/ · license: arquivo de licença ou URL do site da fundição. Vazio = botão desativado. */
     display: { family: 'ANTRIPODA CONDENSED', download: 'assets/fonts/fonte-display.zip', license: 'assets/fonts/fonte-display-licenca.txt', role: 'títulos', weights: [800], files: [
      { src: 'assets/fonts/display-800.ttf', weight: 800, style: 'normal' },
  ], fallback: '\'Trebuchet MS\', system-ui, sans-serif' },
    text:    { family: 'Fractul', download: 'assets/fonts/fonte-texto.zip', license: 'assets/fonts/fonte-texto-licenca.txt', role: 'texto corrido', weights: [400, 700], files: [
      { src: 'assets/fonts/texto-400.ttf', weight: 400, style: 'normal' },
      { src: 'assets/fonts/texto-700.ttf', weight: 700, style: 'normal' },
  ], fallback: 'system-ui, -apple-system, \'Segoe UI\', sans-serif' },
    /* OPCIONAL: só para marcas com sub-marcas e orientações de arquitetura. Sem sub-marcas, apague esta linha (o box some da Tipografia). */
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
    principalSvg: '<svg viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg"><path style="fill:var(--c1)" fill-rule="evenodd" d="M50 6a44 44 0 1 1 0 88a44 44 0 0 1 0-88zm0 24a20 20 0 1 0 0 40a20 20 0 0 0 0-40z"/><text x="110" y="68" font-family="Trebuchet MS, Arial, sans-serif" font-size="56" font-weight="700" letter-spacing="-1" style="fill:var(--c2)">aurora</text></svg>',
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
    email: 'contato@motoradesign.com',
    date: 'Novembro/2026',
    contacts: ['contato@motoradesign.com', 'www.motoradesign.com', 'São Paulo - SP'],
    /* E-mail que recebe as referências enviadas pelo cliente (Território de marca → Repositório).
       Usa o serviço gratuito FormSubmit (formsubmit.co): no 1º envio chega um e-mail de ativação — clique em "Activate".
       Vazio = os links ficam salvos só no navegador do cliente. */
    refsEmail: 'contato@motoradesign.com',
  },
};
