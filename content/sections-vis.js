/* ============================================================
   CONTEÚDO · Expressão visual
   Paleta, tipografia e logos são lidos de brand.js
   automaticamente — aqui ficam só os textos e a ordem.
   ============================================================ */
(function () {
  const T = window.T, B = window.BRAND, P = '[preencher]';
  const L = B.logos, F = B.fonts;
  const fontFamily = (k) => `var(--font-${k})`;
  /* botões de download da fonte: fonts.X.download (arquivo/zip) e fonts.X.license (arquivo ou URL) */
  /* botões só quando a fonte pode ser baixada pelo manual (download e/ou licença preenchidos) */
  const fontDl = (f) => {
    if (!f.download && !f.license) return '';
    const btn = (href, label, ext) => href ? `<a class="btn${ext ? '' : ' accent'}" href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ' download'}>${label}</a>` : `<a class="btn${ext ? '' : ' accent'}" aria-disabled="true" title="[preencher] caminho em brand.js">${label}</a>`;
    return `<div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:auto; padding-top:12px">${btn(f.download, '↓ Baixar fonte', false)}${btn(f.license, '↓ Licença', true)}</div>`;
  };

  /* "O que é esse texto?" / "Para que serve?" — ícone (i) no título de cada seção */
  const INFO = {
    conceito: { what: 'Explica o que o logotipo representa, ressaltando suas características mais marcantes, e o conceito de todo o sistema visual.', why: 'Dar sentido às escolhas visuais e alinhar todos sobre o que queremos comunicar com a identidade.' },
    assinaturas: { what: 'As versões oficiais da marca e quando usar cada uma.', why: 'Garantir que a versão certa seja usada em cada contexto, formato e fundo.' },
    'grid-marca': { what: 'A malha de construção que define as proporções do logotipo e, a partir dela, a área de proteção mínima ao redor da marca.', why: 'Preservar a geometria da marca e garantir legibilidade e destaque, evitando que outros elementos invadam seu espaço.' },
    'usos-indevidos': { what: 'Exemplos do que não fazer com a marca.', why: 'Evitar distorções e alterações que enfraquecem o reconhecimento da identidade.' },
    alinhamento: { what: 'Os alinhamentos preferenciais de cada versão da marca.', why: 'Orientar a composição de peças para que a marca se encaixe de forma consistente nos layouts.' },
    reducao: { what: 'Os tamanhos mínimos de reprodução da marca, no impresso e no digital.', why: 'Garantir que a marca continue legível mesmo em aplicações pequenas.' },
    paleta: { what: 'As cores oficiais da marca, com seus códigos HEX, RGB, CMYK e Pantone.', why: 'Garantir fidelidade de cor em qualquer meio. Clique nos códigos para copiar.' },
    'figura-fundo': { what: 'As combinações de cor entre figura (textos, grafismos, ilustrações) e fundo.', why: 'Garantir legibilidade, hierarquia e harmonia, mantendo o equilíbrio e a acessibilidade das peças.' },
    matriz: { what: 'Um guia de consulta rápida com todas as combinações de figura e fundo que funcionam dentro da paleta da marca.', why: 'Garantir legibilidade e equilíbrio nos layouts. As combinações que não aparecem aqui têm contraste insuficiente e não devem ser utilizadas.', moreLabel: 'E os números?', more: 'São a razão de contraste entre a figura e o fundo, de 1:1 (sem contraste) a 21:1 (preto sobre branco), pelo padrão internacional de acessibilidade (WCAG). Como referência: 4,5:1 ou mais para textos pequenos; 3:1 ou mais para títulos grandes, grafismos e logos.' },
    'aplicacao-cor': { what: 'A variação da marca indicada para cada tipo de fundo.', why: 'Facilitar a escolha da versão certa do logotipo sobre cores da paleta ou fora dela, fotos e fundos variados.' },
    monocromia: { what: 'O uso da marca em preto e branco.', why: 'Orientar aplicações em uma cor só, como impressões P&B, carimbos e gravações.' },
    'elementos-editoriais': { what: 'Os grafismos e elementos de apoio do sistema visual.', why: 'Enriquecer as peças com elementos próprios da identidade, de forma consistente.' },
    tipografia: { what: 'As famílias tipográficas oficiais e o papel de cada uma.', why: 'Manter a hierarquia e a voz visual da marca em todos os textos.' },
    imagens: { what: 'O tratamento gráfico aplicado às fotografias.', why: 'Garantir que as imagens tenham uma linguagem visual única e reconhecível.' },
    'grid-layout': { what: 'Como organizar as guias e margens na construção dos layouts, com exemplos de aplicação e as proporções entre marca, símbolo e texto.', why: 'Manter a consistência, a organização e o equilíbrio visual entre os layouts da marca.' },
    exemplos: { what: 'Peças reais que aplicam o sistema visual.', why: 'Servir de referência prática para novas criações.' },
    downloads: { what: 'A central de arquivos originais da marca.', why: 'Garantir que todos usem sempre os arquivos oficiais e atualizados.' },
  };

  window.VIS_SECTIONS = [
    /* ---------- 01 · Construção ---------- */
    {
      id: 'conceito', label: 'Conceito', group: '01 · Construção',
      crumb: 'Construção', title: 'Conceito',
      sub: 'O que o logotipo representa e o que a identidade comunica.',
      render: () => `<div class="flow">
        ${T.pic('assets/fotos/conceito-destaque.jpg', 'logo aplicado · imagem de destaque', '16/9')}
        <div class="box ed flow">
          ${T.lbl('O que o logotipo representa')}
          ${T.lead(`${P} O que o logotipo ${T.de()} representa e de onde vem a ideia.`)}
          ${T.body(`${P} Suas características mais marcantes: forma, símbolo, tipografia, cor.`)}
        </div>
        <div class="box ed flow">
          ${T.lbl('O sistema visual')}
          ${T.body(`${P} O conceito do sistema visual como um todo e o que queremos comunicar com a identidade.`)}
        </div>
      </div>`,
    },
    {
      id: 'assinaturas', label: 'Assinaturas', group: '01 · Construção',
      crumb: 'Construção', title: 'Assinaturas',
      sub: `A marca ${T.de()} apresenta quatro variações de assinatura. Cada assinatura deve ser utilizada individualmente. Nunca use mais de uma assinatura no mesmo layout.`,
      render: () => {
        const SIG = (B.signatures || []).map((sg) => ({ ...sg, use: String(sg.use || '').replace(/\{marca\}/g, B.name) })), dir = B.signaturesDir || 'assets/logos/assinaturas';
        const img = (sg, h) => `<img data-sig="${sg.id}" src="${dir}/${sg.id}-principal.svg" alt="${B.name} · ${sg.label}" data-ph="${sg.label} · ${dir}/${sg.id}-principal.svg" style="max-height:${h}px; max-width:80%; object-fit:contain" onerror="T.__sigMissing(this)">`;
        const dl = (sg) => `<a class="btn" data-sig-dl="${sg.id}" href="${dir}/${sg.id}-principal.svg" download="${sg.id}-principal.svg" style="align-self:flex-start">↓ Baixar <span data-sig-dl-label>principal</span> · SVG</a>`;
        const [main, ...rest] = SIG;
        return `<div class="flow sig-page" data-sig-page data-sig-dir="${dir}" data-mode="principal">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap">
          <button class="btn accent" type="button" data-sig-zip>↓ Baixar todas as versões · ZIP</button>
          ${window.SIGMODES.seg()}
        </div>
        ${main ? `<div class="box flow sig-card">
          <div class="lbl" style="margin:0">Assinatura principal · ${main.label}</div>
          <div class="logo-stage sig-stage">${img(main, 110)}</div>
          ${T.hint(main.use)}
          ${dl(main)}
        </div>` : ''}
        <div class="grid cols-2">${rest.map((sg) => `<div class="box flow sig-card" style="padding:16px">
          <div class="lbl" style="margin:0">${sg.label}</div>
          <div class="logo-stage sig-stage" style="min-height:150px">${img(sg, 90)}</div>
          ${T.hint(sg.use)}
          ${dl(sg)}
        </div>`).join('')}</div>
      </div>`;
      },
    },
    {
      id: 'grid-marca', label: 'Grid e arejamento', group: '01 · Construção',
      crumb: 'Construção', title: 'Grid e arejamento',
      sub: 'As proporções que regem o desenho da marca e o espaço de proteção que deriva delas.',
      render: () => `<div class="flow">
        ${T.lbl('Grid de construção')}
        ${(B.signatures || []).map((sg) => `<div class="grid cols-2" style="align-items:stretch">
          ${T.fit(`assets/diagramas/grid/${sg.id}-grid.svg`, `grid · ${sg.label}`, '16/9')}
          <div class="box flow">${T.lbl(sg.label)}${T.body(`${P} Medidas do grid desta assinatura (ex.: W = largura da haste do H; X = …).`)}</div>
        </div>`).join('')}
        ${T.lbl('Arejamento')}
        ${(B.signatures || []).map((sg) => `<div class="grid cols-2" style="align-items:stretch">
          ${T.docmock(`assets/diagramas/grid/${sg.id}-arejamento.svg`, `arejamento · ${sg.label}`)}
          <div class="box flow">${T.lbl(sg.label)}${T.body(`${P} Área de proteção desta assinatura (ex.: 1x ao redor da marca).`)}</div>
        </div>`).join('')}
        ${T.hint(`Para criar novas assinaturas, fale com a ${B.agency.name}: <a href="mailto:${B.agency.email}">${B.agency.email}</a>`)}
      </div>`,
    },
    {
      id: 'usos-indevidos', label: 'Usos indevidos', group: '01 · Construção',
      crumb: 'Construção', title: 'Usos indevidos',
      sub: 'Preserve sempre os elementos e a estrutura da marca. Não distorça ou altere as suas formas, pois isso pode comprometer o seu reconhecimento. Abaixo, uma lista com as principais aplicações a serem evitadas.',
      render: () => `<div class="flow">${[
        ['Não distorcer', 'Não achatar, alongar ou criar perspectivas.'],
        ['Não criar novas assinaturas', 'Não alterar a disposição nem a proporção entre os elementos.'],
        ['Não alterar as cores', 'Use apenas as combinações de cor aprovadas.'],
      ].map(([t, d], i) => {
        const n = String(i + 1).padStart(2, '0');
        return `<div class="dd no flow" style="padding:22px">
          <div class="hd" style="margin:0"><span class="badge">✕</span> <span class="dd-t">${n}. ${t}</span></div>
          ${T.hint(d)}
          <div class="grid cols-2">${['a', 'b'].map((v) => T.fit(`assets/diagramas/uso-incorreto-${n}${v}.svg`, `exemplo ${v.toUpperCase()}`, '16/9')).join('')}</div>
        </div>`;
      }).join('')}</div>`,
    },
    {
      id: 'alinhamento', label: 'Alinhamento', group: '01 · Construção',
      crumb: 'Construção', title: 'Alinhamento da marca',
      sub: 'Cada assinatura possui um alinhamento preferencial indicado. Siga as instruções a seguir para cada uma delas:',
      render: () => {
        /* por assinatura: 3 quadros nativos. Padrão: centro ✓ preferencial, esquerda ✓ secundária, direita ✕ não recomendada (nessa ordem).
           Mude por marca em brand.js → signatures[].align = { center: ['ok', 'Preferencial'], left: ['ok', 'Secundária'], right: ['no', 'Não recomendada'] }
           ou no modo edição (clique no ✓/✕ para alternar; arraste o logo para ajuste óptico; duplo clique volta ao automático). */
        const dir = B.signaturesDir || 'assets/logos/assinaturas';
        const DEF = { center: ['ok', 'Preferencial'], left: ['ok', 'Secundária'], right: ['no', 'Não recomendada'] };
        const tile = (sg, pos) => {
          const [st, title] = (sg.align || {})[pos] || DEF[pos], ok = st === 'ok';
          return `<div class="dd ${ok ? 'ok' : 'no'} flow" style="padding:14px" data-ddk="align|${sg.id}|${pos}">
            <div class="hd" style="margin:0; font-size:15px"><span class="badge" style="width:20px; height:20px; font-size:11px">${ok ? '✓' : '✕'}</span> <span class="dd-t">${title}</span></div>
            ${T.alignmock(`${dir}/${sg.id}-positivo.svg`, pos, `${sg.id}|${pos}`, `${sg.label} · ${pos}`)}
          </div>`;
        };
        return `<div class="flow">${(B.signatures || []).map((sg) => `<div class="box flow">
            ${T.lbl(sg.label)}
            <p class="hint-s">Recomendações de alinhamento para esta assinatura.</p>
            <div class="grid cols-3">${Object.keys(sg.align || DEF).map((p) => tile(sg, p)).join('')}</div>
          </div>`).join('')}</div>`;
      },
    },
    {
      id: 'reducao', label: 'Redução', group: '01 · Construção',
      crumb: 'Construção', title: 'Redução / tamanho mínimo',
      sub: 'Em caso de dúvida quanto ao limite para reduzir a marca em determinado suporte, seja ele gráfico ou digital, aconselha-se realizar testes para encontrar o tamanho mínimo ideal a ser utilizado.',
      /* referência (largura/altura) e valores mínimos: brand.js → reduceBy e signatures[].minPrint (mm) / minDigital (px),
         ou no modo edição desta página (vira overrides.reduce). O quadro é nativo: logo da assinatura + cota pontilhada. */
      render: () => {
        const st = T.reduceState(), dir = B.signaturesDir || 'assets/logos/assinaturas';
        return `<div class="flow" data-reduce-page>
        <div class="box"><p class="copytext" data-noedit>Para a marca <b>${B.name}</b>, em qualquer versão da sua assinatura, os seus tamanhos mínimos foram definidos com base na <span data-red-by>${st.by}</span> do logotipo.</p></div>
        <div class="grid cols-2">${(B.signatures || []).map((sg) => { const v = st.get(sg.id); return `<div class="box flow sig-card" style="padding:18px">
          ${T.lbl(sg.label)}
          ${T.reducemock(`${dir}/${sg.id}-positivo.svg`, sg.id, st, `redução · ${sg.label}`)}
          <div class="chips"><span class="chip rd-chip" data-noedit>${v.print !== '' ? v.print : '[preencher]'} mm impresso</span><span class="chip rd-chip" data-noedit>${v.digital !== '' ? v.digital : '[preencher]'} px digital</span></div>
        </div>`; }).join('')}</div>
      </div>`;
      },
    },

    /* ---------- 02 · Cores ---------- */
    {
      id: 'paleta', label: 'Paleta', group: '02 · Cores',
      crumb: 'Cores', title: 'Paleta de cores',
      sub: 'A paleta de cores representa a identidade e personalidade da marca, com tons que se conectam conceitualmente com o propósito da instituição.',
      render: () => `<div class="flow">
        <div>${T.lbl('Principais')}${T.colors(B.colors.principais)}</div>
        ${B.colors.secundarias && B.colors.secundarias.length ? `<div>${T.lbl('Secundárias')}${T.colors(B.colors.secundarias)}</div>` : ''}
        ${B.colors.neutras && B.colors.neutras.length ? T.opt('neutras', 'Cores neutras', `<div>${T.lbl('Neutras')}${T.colors(B.colors.neutras)}</div>`) : ''}
        ${(() => {
          const A = B.colors.porAplicacao || {};
          const groups = A.groups || (B.themes || []).map((t) => ({ label: t.label, palette: t.palette }));
          if (!groups.length) return '';
          return T.opt('cores-aplicacao', 'Cores por produto, serviço ou iniciativa', `<div class="flow">
            <div>${T.lbl(A.title || 'Cores por produto, serviço ou iniciativa')}${T.hint(A.intro || `${P} Quando a arquitetura da marca exigir, cada produto, serviço ou iniciativa tem sua cor ou combinação de cores.`)}</div>
            ${groups.map((g) => `<div class="box flow" style="padding:18px">
              <div class="lbl" style="margin:0">${g.label}</div>
              ${g.note ? T.hint(g.note) : ''}
              ${T.colors(g.palette)}
            </div>`).join('')}
          </div>`);
        })()}
      </div>`,
    },
    {
      id: 'figura-fundo', label: 'Figura e fundo', group: '02 · Cores',
      crumb: 'Cores', title: 'Figura e fundo',
      sub: 'O contraste entre as cores da paleta garante clareza, legibilidade e impacto visual. Ele destaca os elementos principais, cria hierarquia e transmite a personalidade da marca de forma consistente.',
      render: () => {
        const C = B.colors, FF = C.figuraFundo || {};
        const all = [...(C.principais || []), ...(C.secundarias || []), ...(C.neutras || [])];
        const ex = FF.exemplos || { ok: [], no: [] };
        const exPic = (ok, cap, i) => `<figure class="dd ${ok ? 'ok' : 'no'} flow lay-ex" style="margin:0; padding:14px">
          <div class="hd" style="margin:0; font-size:15px"><span class="badge" style="width:20px; height:20px; font-size:11px">${ok ? '✓' : '✕'}</span> <span class="dd-t">${ok ? 'Correto' : 'Evite'}</span></div>
          ${T.pic(`assets/diagramas/figura-fundo/${ok ? 'correto' : 'indevido'}-0${i + 1}.svg`, ok ? 'exemplo correto' : 'exemplo indevido', '4/5')}
          ${T.cap(`figura-fundo|${ok ? 'ok' : 'no'}|${i}`, cap)}
        </figure>`;
        const group = (title, kind) => { const g = FF[kind] || {}, list = T.ffCombos(kind); return list.length ? `<div class="box flow">
          ${T.lbl(title)}
          <p class="copytext" data-ff-text="${kind}" data-noedit>${T.ffComboText(kind, list, all)}</p>
          <div class="grid cols-3" data-ff-combos="${kind}" data-noedit>${list.map((c) => T.comboTile(c, all, kind)).join('')}</div>
        </div>` : ''; };
        return `<div class="flow">
        <div class="box flow">
          ${T.lbl('Cores por layout')}
          <div class="flow" data-ff-wrap data-noedit>${T.ffBlock(T.ffLayouts(), all)}</div>
        </div>
        ${group('Layouts de impacto', 'impacto')}
        ${group('Manchas gráficas densas', 'denso')}
        <div class="box flow">
          ${T.lbl('Combinações possíveis', INFO.matriz)}
          ${T.body('Cada faixa representa uma cor de fundo. Sobre ela estão as cores que podem ser aplicadas como figura (grafismo, texto, logo, símbolo…), ordenadas da combinação de maior contraste para a de menor. Para textos, priorize sempre as primeiras cores de cada faixa: quanto menor o texto, mais o contraste importa.')}
          <div data-ff-matrix data-noedit>${T.contrastMatrix(all, FF)}</div>
        </div>
        <div class="flow">
          ${T.lbl('Exemplos aplicados')}
          ${ex.ok && ex.ok.length ? `<div class="grid cols-2" data-zoom>${ex.ok.map((c, i) => exPic(true, c, i)).join('')}</div>` : ''}
          ${ex.no && ex.no.length ? `<div class="grid cols-2" data-zoom>${ex.no.map((c, i) => exPic(false, c, i)).join('')}</div>` : ''}
        </div>
      </div>`;
      },
    },
    {
      id: 'aplicacao-cor', label: 'Aplicação da marca', group: '02 · Cores',
      crumb: 'Cores', title: 'Aplicação da marca',
      sub: 'Combinações recomendadas e não recomendadas para aplicação da marca, dentro da paleta de cor institucional.',
      render: () => {
        const A = B.colors.aplicacao || {}, FP = A.foraPaleta || {}, FO = A.fotos || {};
        return `<div class="flow">
        <div class="box flow">
          ${T.lbl('Principais variações')}
          <p class="copytext" data-ap-hl-text data-noedit>${T.apHLText()}</p>
          <div class="grid cols-2" data-ap-hl data-noedit>${T.apHLHtml()}</div>
        </div>
        ${[
          ['Marca colorida', 'colorido'],
          ['Positivo e negativo', 'pn'],
          ['Monocromática', 'mono'],
        ].filter(([, k]) => T.apVersions(k).length).map(([t, k]) => `<div class="box flow">
          ${T.lbl(t)}
          ${k === 'mono' ? T.body(`A marca ${T.de()} pode ser aplicada em sua variação monocromática sobre diferentes cores de fundo. Abaixo, combinações recomendadas e não recomendadas, dentro da paleta de cor da marca.`) : (A.textos || {})[k] ? T.body(A.textos[k]) : ''}
          ${T.apGroup(k)}
        </div>${k === 'pn' && A.importante ? `<div class="box"><p class="ap-note"><b>IMPORTANTE!</b> ${A.importante}</p></div>` : ''}`).join('')}
        <div class="box flow">
          ${T.lbl('Escala de cinza', INFO.monocromia)}
          ${T.body('Para aplicar a marca em monocromia (preto e branco) sobre um fundo em escala de cinza, deve-se observar onde os contrastes são mais visíveis. São os casos de etiquetas com código de barra, documentos que podem ser fotocopiados ou impressos em preto e branco, entre outros.')}
          <div data-noedit>${T.grayScale()}</div>
        </div>
        ${FP.exemplos && FP.exemplos.length ? `<div class="box flow">
          ${T.lbl('Fundos fora da paleta')}
          ${(FP.texts || []).map(T.body).join('')}
          <div class="ap-grid">${FP.exemplos.map(T.apFree).join('')}</div>
        </div>` : ''}
        ${FO.photo ? `<div class="box flow">
          ${T.lbl('Sobre fotos')}
          ${(FO.texts || []).map(T.body).join('')}
          ${T.apPhoto(FO.photo)}
        </div>` : ''}
      </div>`;
      },
    },

    /* ---------- 03 · Elementos ---------- */
    {
      id: 'tipografia', label: 'Tipografia', group: '03 · Elementos',
      crumb: 'Elementos', title: 'Tipografia',
      sub: `As famílias tipográficas usadas em todas as composições ${T.de()} são ${F.display.family} para títulos e ${F.text.family} para textos corridos, aplicadas com as seguintes recomendações:`,
      render: () => {
        const WN = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
        const wname = (f, w) => (f.weightNames || {})[w] || WN[w] || String(w);
        /* espécime em imagem (fonte sem licença para web): fonts.X.specimens = { peso: 'assets/fonts/display-800-especime.svg' } */
        const spec = (f, w) => (f.specimens || {})[w] || '';
        const specImg = (src) => `<div class="fp-spec" style="-webkit-mask-image:url('${src}'); mask-image:url('${src}')"></div>`;
        const card = (k, f, sizes, def) => {
          const ws = f.weights && f.weights.length ? f.weights : [400], w0 = ws[0], s0 = spec(f, w0);
          return `<div class="box flow" data-font-card="${k}">
            <div class="ft-head">${T.lbl(`${f.family} · ${f.role}`)}${ws.map((w) => `<span class="ft-sys">${wname(f, w)}</span>`).join('')}${f.system ? (f.link ? `<a class="ft-sys ft-sys-link" href="${f.link}" target="_blank" rel="noopener" title="Abrir página de download">${f.system} ↗</a>` : `<span class="ft-sys">${f.system}</span>`) : ''}</div>
            <div class="fontprev" data-specs='${JSON.stringify(f.specimens || {}).replace(/'/g, '&#39;')}'>
              <div class="controls">
                <input type="text" data-fontprev-input placeholder="Digite um texto…" value="${def}"${s0 ? ' hidden' : ''}>
                <div class="seg" data-fontsize-seg>${sizes.map((z, i) => `<button type="button"${i === 1 ? ' class="on"' : ''} data-size="${z}">${'PMG'[i]}</button>`).join('')}</div>
                ${ws.length > 1 ? `<div class="seg" data-fontweight-seg>${ws.map((w, i) => `<button type="button"${i ? '' : ' class="on"'} data-weight="${w}">${wname(f, w)}</button>`).join('')}</div>` : ''}
              </div>
              <div class="preview fp-${f.for || k}" data-fontprev-out style="font-family:${fontFamily(k)}; font-weight:${w0}; font-size:${sizes[1]}px"${s0 ? ' hidden' : ''}>${def}</div>
              <div data-fontprev-spec${s0 ? '' : ' hidden'} style="font-size:${sizes[1]}px">${s0 ? specImg(s0) : ''}</div>
              ${Object.keys(f.specimens || {}).length ? '<p class="hint-s" style="margin:10px 0 0">Prévia em imagem: a licença desta fonte não permite carregá-la no site.</p>' : ''}
            </div>
            ${f.importante ? T.opt(`fonte-importante-${k}`, `Importante · ${f.family}`, `<div class="ap-note-box"><p class="ap-note"><b>IMPORTANTE!</b> ${f.importante}</p></div>`) : ''}
            ${fontDl(f)}
          </div>`;
        };
        return `<div class="flow">
        <div class="flow">${T.lbl('Tipografia principal')}${T.body('As fontes oficiais da marca. Devem ser a escolha preferida sempre que possível.')}</div>
        ${card('display', F.display, [40, 64, 96], B.slogan.replace(/\*/g, ''))}
        ${card('text', F.text, [16, 20, 28], 'Texto corrido de exemplo para ver o ritmo, a entrelinha e a leitura em parágrafos.')}
        ${(F.apoio || []).length ? `<div class="flow">${T.lbl('Tipografia de apoio')}${T.body('Alternativas para materiais feitos em plataformas online (Google Slides, web e similares), quando as fontes principais não estiverem disponíveis.')}</div>` : ''}
        ${(F.apoio || []).map((f, i) => card('apoio-' + i, f, f.for === 'text' ? [16, 20, 28] : [40, 64, 96], f.for === 'text' ? 'Texto corrido de exemplo para ver o ritmo, a entrelinha e a leitura em parágrafos.' : B.slogan.replace(/\*/g, ''))).join('')}
        ${F.sub && F.sub.family ? card('sub', Object.assign({}, F.sub, { uso: F.sub.uso || `Reservada à criação de assinaturas de sub-marcas (eventos, experiências, programas). Não é usada em texto corrido nem em títulos institucionais: essa função é da ${F.text.family} e da ${F.display.family}.` }), [40, 64, 96], 'Aa Bb Cc') : ''}
      </div>`;
      },
    },
    {
      id: 'elementos-editoriais', label: 'Elementos gráficos', group: '03 · Elementos',
      crumb: 'Elementos', title: 'Elementos gráficos',
      sub: `Os elementos gráficos ${T.de()} ${(B.elementos || {}).intro || '[preencher: de onde vêm e o que representam (ex.: derivados do símbolo, inspirados em…)]'}. Eles complementam a marca em cards, capas e posts, reforçando a identidade visual com as seguintes recomendações:`,
      render: () => {
        /* Tudo vem de brand.js → elementos. Imagens 4:5 em assets/diagramas/grafismos/, nome fixo pela posição:
           elemento-01.svg (visão geral, 1:1, só com título) · elemento-01-correto-01.svg / elemento-01-indevido-01.svg (exemplos do elemento)
           composicao-01.svg · correto-01.svg / indevido-01.svg (exemplos gerais, opcionais). Lista vazia oculta o bloco. */
        const E = B.elementos || {}, dir = 'assets/diagramas/grafismos';
        const n2 = (i) => String(i + 1).padStart(2, '0');
        const pic = (file, alt, sq) => `<div class="el-pic${sq ? ' sq' : ''}"><img src="${dir}/${file}" alt="${alt}" data-ph="${alt} · ${file} · ${sq ? '800 × 800 (1:1)' : '800 × 1000 (4:5)'}" onerror="T.__missing(this, 320)"></div>`;
        const card = (kind, file, title, cap) => `<figure class="${kind === 'no' ? 'dd no' : kind === 'ok' ? 'dd ok' : ''} flow el-card" style="margin:0">
          ${kind ? `<div class="hd" style="margin:0; font-size:15px"><span class="badge" style="width:20px; height:20px; font-size:11px">${kind === 'ok' ? '✓' : '✕'}</span> <span class="dd-t">${title}</span></div>` : `<div class="lbl" style="margin:0">${title}</div>`}
          ${pic(file, title, !kind)}
          ${kind ? T.cap(`elementos|${file.replace(/\.\w+$/, '')}`, cap || '') : ''}
        </figure>`;
        const grid = (items, cols) => `<div class="grid cols-${cols || 2}" data-zoom>${items}</div>`;
        /* exemplos: { texto, itens: ['legenda', ...] } → arquivos <prefixo>correto-NN */
        const exs = (G, kind, prefix) => (G && G.itens && G.itens.length ? `<div class="flow el-exs">${G.texto ? T.body(G.texto) : ''}${grid(G.itens.map((c, i) => card(kind, `${prefix}${kind === 'ok' ? 'correto' : 'indevido'}-${n2(i)}.svg`, kind === 'ok' ? 'Correto' : 'Evite', c)).join(''))}</div>` : '');
        const box = (label, body) => (body ? `<div class="box flow">${T.lbl(label)}${body}</div>` : '');
        /* compatível com o formato antigo (elementos.grafismos) */
        const ITENS = E.itens || ((E.grafismos || {}).itens || []).map((g) => ({ nome: g.nome, desc: g.desc }));
        const TXT = E.texto !== undefined ? E.texto : (E.grafismos || {}).texto;
        const C = E.composicao || {};
        return `<div class="flow">
        ${ITENS.length ? box('Os elementos', `${TXT ? T.body(TXT) : ''}${grid(ITENS.map((g, i) => card('', `elemento-${n2(i)}.svg`, g.nome || `Elemento ${i + 1}`)).join(''), Math.min(ITENS.length, 4))}`) : ''}
        ${ITENS.map((g, i) => { const ex = exs(g.corretos, 'ok', `elemento-${n2(i)}-`) + exs(g.indevidos, 'no', `elemento-${n2(i)}-`); return ex || g.uso ? box(g.nome || `Elemento ${i + 1}`, (g.uso ? T.body(g.uso) : '') + ex) : ''; }).join('')}
        ${C.itens && C.itens.length ? box('Composição', `${C.texto ? T.body(C.texto) : ''}${grid(C.itens.map((c, i) => card('ok', `composicao-${n2(i)}.svg`, c.titulo || 'Composição', c.desc)).join(''))}`) : ''}
        ${box('Aplicações corretas', exs(E.corretos, 'ok', ''))}
        ${box('Aplicações a evitar', exs(E.indevidos, 'no', ''))}
      </div>`;
      },
    },

    /* ---------- 04 · Layouts ---------- */
    {
      id: 'imagens', label: 'Uso de imagens', group: '04 · Layouts',
      crumb: 'Layouts', title: 'Uso de imagens',
      sub: 'Tratamento das fotos nas peças: filtros, cores e como configurá-los.',
      render: () => {
        /* brand.js → imagens: { texto, itens: [{ titulo, desc, src?, config?, filtro? }] }. filtro: tratamento aplicado pelo site (ver T.fx em wf-lib.js);
           o visitante vê com/sem e aplica numa foto dele. A foto do exemplo deve ser a ORIGINAL, sem tratamento. config: print da tela de configuração (Photoshop: saturação, gradient map...);
           true = assets/fotos/tratamento/tratamento-NN-config.png, ou o caminho do arquivo. Sem config, não aparece. Fotos 4:5 (1200 × 1500) em assets/fotos/tratamento/tratamento-01.jpg...
           src opcional aponta para outra foto do manual (ex.: as de Direção de imagem). Lista vazia oculta os exemplos. */
        const I = B.imagens || {}, list = I.itens || [];
        const n2 = (i) => String(i + 1).padStart(2, '0');
        const card = (it, i) => { const src = it.src || `assets/fotos/tratamento/tratamento-${n2(i)}.jpg`; return `<figure class="flow el-card" style="margin:0" data-fxkey="tratamento-${n2(i)}" data-fx='${JSON.stringify(it.filtro || null).replace(/'/g, '&#39;')}'>
          ${it.titulo ? `<div class="lbl" style="margin:0">${it.titulo}</div>` : ''}
          <div class="im-pic"><img src="${src}" alt="${it.titulo || 'foto de exemplo'}" data-ph="foto de exemplo · tratamento-${n2(i)}.jpg · 1200 × 1500 (4:5)" onload="T.fx.loaded(this)" onerror="T.__missing(this, 320)"></div>
          <div class="im-fxbar"${T.fx && T.fx.has(it.filtro) ? '' : ' hidden'} data-noedit><div class="seg"><button type="button" class="on" data-fxv="on">Com tratamento</button><button type="button" data-fxv="off">Sem</button></div><button type="button" class="btn" data-fx-tool>Aplicar em uma foto</button></div>
          ${T.cap(`imagens|tratamento-${n2(i)}`, it.desc || '')}
          ${it.config ? `<div class="im-cfg"><div class="lbl" style="margin:0 0 8px">Configuração</div><img src="${it.config === true ? `assets/fotos/tratamento/tratamento-${n2(i)}-config.png` : it.config}" alt="configuração do tratamento" data-ph="print da configuração · tratamento-${n2(i)}-config.png" onerror="T.__missing(this, 200)"></div>` : ''}
        </figure>`; };
        return `<div class="flow">
        <div class="box ed flow">
          ${T.body(I.texto || '[preencher] Regras de tratamento das fotos: cores, filtros, contraste, P&B, opacidade.')}
        </div>
        ${list.length ? `<div class="grid cols-2" data-zoom>${list.map(card).join('')}</div>` : ''}
      </div>`;
      },
    },
    {
      id: 'grid-layout', label: 'Grid para layouts', group: '04 · Layouts',
      crumb: 'Layouts', title: 'Grid para layouts',
      sub: (B.grid || {}).sub || 'Uma única estrutura de colunas e margens organiza os layouts da marca e se adapta a cada formato.',
      render: () => {
        /* brand.js → grid: { sub, estrutura, destaque, formatos, indevidos, proporcao }. Cada bloco é opcional
           (lista vazia oculta; todos podem ser ocultados em Módulos do projeto). O grid é desenhado pelo manual a partir de grid.estrutura.
           Exemplos: assets/diagramas/layouts/layout-<formato>-NN.webp (ou .svg/.jpg/.png), só o layout, sem o grid. Ver LEIA-ME. */
        const G = B.grid || {}, L = B.layouts || {}, n2 = (i) => String(i + 1).padStart(2, '0'), ld = 'assets/diagramas/layouts';
        const c = T.grid.cfg(), F = T.grid.formatos();
        /* 1. grid base: texto automático + diagrama de cada formato */
        const blkBase = T.opt('grid-base', 'Grid · Grid base', `<div class="box flow">
            ${T.lbl('Grid base')}
            <div class="flow" data-gr-text>${T.grid.text(c).map(T.body).join('')}</div>
            ${G.destaque ? T.body(`<b>${G.destaque}</b>`) : ''}
            <div class="grid cols-3" data-gr-diag>${F.map((f) => T.grid.diagCard(f, c)).join('')}</div>
          </div>`);
        /* 2. exemplos por formato, com o grid por cima (botão liga/desliga) */
        const ex = (f, i, cap) => { const nm = `layout-${f.id}-${n2(i)}`; return `<figure class="flow gr-ex" style="margin:0">
            <div class="gr-pic" data-gf="${f.id}" style="aspect-ratio:${f.w} / ${f.h}"><img src="${ld}/${nm}.webp" data-gbase="${ld}/${nm}" alt="exemplo de layout ${f.nome.toLowerCase()}" data-ph="layout · ${nm}.webp · ${f.w} × ${f.h}" onerror="T.grid.ext(this)">${T.grid.svg(f, c, 'ov')}</div>
            ${T.cap(`layouts|${nm}`, cap || '')}
          </figure>`; };
        const caps = (f) => (Array.isArray(f.exemplos) ? f.exemplos : Array(+f.exemplos || 0).fill(''));
        const FX = F.filter((f) => caps(f).length);
        const blkEx = FX.length ? T.opt('grid-exemplos', 'Grid · Exemplos por formato', `<div class="box flow gr-exbox gr-on">
            ${T.lbl('Exemplos por formato')}
            ${G.exemplosTexto ? T.body(G.exemplosTexto) : ''}
            ${FX.map((f) => `<div class="flow"><div class="gr-fmtrow"><div class="gr-fmt">${f.nome} · ${T.grid.ratio(f)}</div><button type="button" class="btn gr-tg" data-gr-toggle aria-pressed="true">Ocultar grid</button></div><div class="grid cols-${f.w / f.h >= 3 ? 2 : 3}" data-zoom>${caps(f).map((cp, i) => ex(f, i, cp)).join('')}</div></div>`).join('')}
          </div>`) : '';
        /* 3. aplicações a evitar (4:5) */
        const card = (kind, i, cap) => { const file = `layout-${kind === 'ok' ? 'correto' : 'indevido'}-${n2(i)}.svg`; return `<figure class="dd ${kind} flow el-card" style="margin:0">
          <div class="hd" style="margin:0; font-size:15px"><span class="badge" style="width:20px; height:20px; font-size:11px">${kind === 'ok' ? '✓' : '✕'}</span> <span class="dd-t">${kind === 'ok' ? 'Correto' : 'Evite'}</span></div>
          <div class="el-pic"><img src="${ld}/${file}" alt="exemplo de layout" data-ph="layout · ${file} · 800 × 1000 (4:5)" onerror="T.__missing(this, 320)"></div>
          ${T.cap(`layouts|${file.replace(/\.svg$/, '')}`, cap || '')}
        </figure>`; };
        const grp = (id, label, X, kind) => (X && X.itens && X.itens.length ? T.opt(id, `Grid · ${label}`, `<div class="box flow">${T.lbl(label)}${X.texto ? T.body(X.texto) : ''}<div class="grid cols-2" data-zoom>${X.itens.map((cp, i) => card(kind, i, cp)).join('')}</div></div>`) : '');
        /* 4. proporção da marca com outros elementos (marca + texto, marca + símbolo...) */
        const PR = G.proporcao || L.proporcao || {};
        const blkProp = PR.itens && PR.itens.length ? T.opt('grid-proporcao', 'Grid · Proporção da marca', `<div class="box flow">
            ${T.lbl(PR.titulo || 'Proporção da marca nos layouts')}
            ${PR.texto ? T.body(PR.texto) : ''}
            <div class="flow" data-zoom>${PR.itens.map((t, i) => `<figure class="flow pr-item" style="margin:0">
              <div class="el-pic pr-pic"><img src="${ld}/proporcao-${n2(i)}.svg" alt="regra de proporção" data-ph="proporção · proporcao-${n2(i)}.svg · 1600 × 900 (16:9)" onerror="T.__missing(this, 260)"></div>
              ${T.cap(`layouts|proporcao-${n2(i)}`, t || '')}
            </figure>`).join('')}</div>
          </div>`) : '';
        return `<div class="flow">${blkBase}${blkEx}${grp('grid-indevidos', 'Aplicações a evitar', G.indevidos || L.indevidos, 'no')}${blkProp}</div>`;
      },
    },
    {
      id: 'exemplos', label: 'Exemplos', group: '04 · Layouts',
      crumb: 'Layouts', title: 'Exemplos',
      sub: 'Os layouts do manual reunidos por formato, para ampliar e baixar, e a marca aplicada em mockups.',
      render: () => {
        /* galeria automática: junta os exemplos de Grid para layouts, Figura e fundo (corretos) e Elementos gráficos (corretos),
           sem repetir arquivos. Peças extras: brand.js → exemplos.extras = [{ src, w, h }] */
        const F = T.grid.formatos(), n2 = (i) => String(i + 1).padStart(2, '0'), items = [];
        const add = (it) => { if (!items.some((x) => (x.src || x.base) === (it.src || it.base))) items.push(it); };
        const cnt = (v) => (Array.isArray(v) ? v.length : +v || 0);
        F.forEach((f) => { for (let i = 0; i < cnt(f.exemplos); i++) add({ base: `assets/diagramas/layouts/layout-${f.id}-${n2(i)}`, w: f.w, h: f.h }); });
        ((((B.colors || {}).figuraFundo || {}).exemplos || {}).ok || []).forEach((c, i) => add({ src: `assets/diagramas/figura-fundo/correto-0${i + 1}.svg`, w: 800, h: 1000 }));
        const E = B.elementos || {}, gd = 'assets/diagramas/grafismos';
        (E.itens || []).forEach((g, i) => ((g.corretos || {}).itens || []).forEach((c, k) => add({ src: `${gd}/elemento-${n2(i)}-correto-${n2(k)}.svg`, w: 800, h: 1000 })));
        ((E.corretos || {}).itens || []).forEach((c, k) => add({ src: `${gd}/correto-${n2(k)}.svg`, w: 800, h: 1000 }));
        ((B.exemplos || {}).extras || []).forEach((x) => add({ src: x.src, w: +x.w || 1080, h: +x.h || 1080 }));
        /* agrupa pelo formato (proporção) */
        const fmtOf = (it) => F.find((f) => Math.abs(f.w / f.h - it.w / it.h) < 0.01) || { id: `r${it.w}x${it.h}`, nome: 'Outros', w: it.w, h: it.h };
        const groups = [];
        items.forEach((it) => { const f = fmtOf(it); let g = groups.find((x) => x.f.id === f.id); if (!g) groups.push(g = { f, list: [] }); g.list.push(it); });
        groups.sort((a, b) => { const ia = F.indexOf(a.f), ib = F.indexOf(b.f); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
        /* mockups e fotos de aplicação: só aparecem aqui. brand.js → exemplos.mockups = ['legenda', ...] · assets/mockups/mockup-NN.webp */
        const MK = (B.exemplos || {}).mockups || [];
        const blkMk = MK.length ? T.opt('ex-mockups', 'Exemplos · Mockups', `<div class="box flow">${T.lbl('Mockups')}${T.carousel(MK.map((c, i) => ({ src: `assets/mockups/mockup-${n2(i)}.webp`, cap: c || '' })))}</div>`) : '';
        if (!groups.length) return `<div class="flow">${blkMk}${T.hint('Nenhum layout ainda: os exemplos de Grid para layouts, Figura e fundo e Elementos gráficos aparecem aqui sozinhos.')}</div>`;
        const fig = (it, f) => { const src = it.src || `${it.base}.webp`, nm = src.split('/').pop(); return `<figure class="flow ex-it" style="margin:0">
            <div class="gr-pic" style="aspect-ratio:${it.w} / ${it.h}"><img src="${src}"${it.base ? ` data-gbase="${it.base}"` : ''} alt="exemplo ${f.nome.toLowerCase()}" data-ph="${nm}" onload="T.exDl(this)" onerror="${it.base ? 'T.grid.ext(this)' : 'T.__missing(this, 260)'}"></div>
            <div class="ex-row"><span class="hint">${f.nome} · ${T.grid.ratio(f)}</span><a class="btn ex-dl" href="${src}" download="${nm}">↓ Baixar</a></div>
          </figure>`; };
        return `<div class="flow">${blkMk}${T.opt('ex-layouts', 'Exemplos · Layouts', `<div class="flow">
          ${T.lbl('Layouts')}
          <div class="ex-filter" role="group" aria-label="Filtrar por formato"><button type="button" class="btn on" data-ex-filter="">Todos</button>${groups.map((g) => `<button type="button" class="btn" data-ex-filter="${g.f.id}">${g.f.nome}</button>`).join('')}</div>
          ${groups.map((g) => `<div class="box flow" data-ex-group="${g.f.id}">${T.lbl(`${g.f.nome} · ${T.grid.ratio(g.f)}`)}<div class="grid cols-${g.f.w / g.f.h >= 3 ? 2 : g.f.w / g.f.h < 0.7 ? 4 : 3}" data-zoom>${g.list.map((it) => fig(it, g.f)).join('')}</div></div>`).join('')}
        </div>`)}</div>`;
      },
    },

    /* ---------- Recursos ---------- */
    {
      id: 'downloads', label: 'Downloads', group: 'Recursos',
      crumb: 'Recursos', title: 'Downloads de assets',
      sub: 'Central de arquivos originais.',
      render: () => {
        /* assinaturas: um box por assinatura (brand.js → signatures), um botão por formato (brand.js → signatureFormats).
           Arquivos: <signaturesDir>/pacotes/<id>-<formato>.zip (todas as cores daquele formato). */
        const FMT = B.signatureFormats || ['svg', 'png', 'pdf'];
        const pk = `${B.signaturesDir}/pacotes`;
        const sigs = `<div class="box flow">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap">
            ${T.lbl('Assinaturas')}
            <button class="btn accent" type="button" data-sig-zip>↓ Baixar tudo · ZIP</button>
          </div>
          ${T.hint('Cada botão baixa um .zip com todas as cores da assinatura no formato escolhido. Em “Baixar tudo”, todas as assinaturas e cores num único arquivo.')}
          <div class="grid cols-2">${(B.signatures || []).map((sg) => `<div class="box flow dl-card">
            <div class="dl-prev dl-logo"><img src="${B.signaturesDir}/${sg.id}-principal.svg" alt="${sg.label}" onload="T.__dlBg(this)" onerror="this.remove()"></div>
            <div class="dl-ttl">${sg.label}</div>
            <div class="dl-btns">${FMT.map((f) => `<a class="btn accent" href="${pk}/${sg.id}-${f}.zip" download>↓ ${f.toUpperCase()}</a>`).join('')}</div>
          </div>`).join('')}</div>
        </div>`;
        /* tipografia: uma prévia por fonte (espécime em imagem quando a licença não permite web) + baixar ou link da plataforma */
        const fprev = (k, f) => { const w = (f.weights || [400])[0], sp = (f.specimens || {})[w];
          return sp ? `<div class="fp-spec dl-fspec" style="-webkit-mask-image:url('${sp}'); mask-image:url('${sp}')"></div>` : `<div class="dl-fprev" style="font-family:${fontFamily(k)}; font-weight:${w}">Aa Bb Cc 123</div>`; };
        const fcard = (k, f) => `<div class="box flow dl-card">
            <div class="dl-prev">${fprev(k, f)}</div>
            <div><div class="dl-ttl">${f.family}</div>${T.hint(f.role || '')}</div>
            <div class="dl-btns">${f.download ? `<a class="btn accent" href="${f.download}" download>↓ Baixar fonte</a>` : ''}${f.link ? `<a class="btn${f.download ? '' : ' accent'}" href="${f.link}" target="_blank" rel="noopener">${f.download ? (f.system || 'Página da fonte') : `Baixar no ${f.system || 'site da fonte'}`} ↗</a>` : ''}${f.license ? `<a class="btn" href="${f.license}"${/^https?:/.test(f.license) ? ' target="_blank" rel="noopener"' : ' download'}>Licença</a>` : ''}${!f.download && !f.link ? '<a class="btn accent" aria-disabled="true" title="Falta o download ou o link da fonte em brand.js">↓ Baixar fonte</a>' : ''}</div>
          </div>`;
        const FONTS = [['display', F.display], ['text', F.text], ...(F.apoio || []).map((f, i) => ['apoio-' + i, f]), ...(F.sub && F.sub.family ? [['sub', F.sub]] : [])].filter(([, f]) => f && f.family);
        const blkFonts = FONTS.length ? T.opt('dl-fontes', 'Downloads · Tipografia', `<div class="box flow">${T.lbl('Tipografia')}<div class="grid cols-2">${FONTS.map(([k, f]) => fcard(k, f)).join('')}</div></div>`) : '';
        /* templates: um .zip com todos os templates em SVG. brand.js → downloads.templates = { arquivo, desc } · sem arquivo oculta o bloco */
        const TP = (B.downloads || {}).templates || {};
        const blkTpl = TP.arquivo !== undefined ? T.opt('dl-templates', 'Downloads · Templates', `<div class="box" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap">
            <div>${T.lbl('Templates')}${T.hint(TP.desc || 'Peças-modelo editáveis em SVG, num único arquivo .zip.')}</div>
            ${TP.arquivo ? `<a class="btn accent" href="${TP.arquivo}"${/^https?:/.test(TP.arquivo) ? ' target="_blank" rel="noopener"' : ' download'}>↓ Baixar templates · ZIP</a>` : '<a class="btn accent" aria-disabled="true" title="Falta o arquivo .zip em brand.js">↓ Baixar templates · ZIP</a>'}
          </div>`) : '';
        /* elementos gráficos: prévia (elemento-NN.svg da página Elementos) + um .zip por formato com todas as peças e cores.
           brand.js → elementos.itens[].pacote = 'id' → assets/elementos/<id>-svg.zip, <id>-png.zip, <id>-eps.zip. Sem pacote: o SVG da página Elementos */
        const EL = (B.elementos || {}).itens || [], gd = 'assets/diagramas/grafismos', ed = 'assets/elementos', EF = (B.downloads || {}).elementoFormatos || ['svg', 'png', 'eps'];
        const elCard = (g, i) => {
          const f = `${gd}/elemento-${String(i + 1).padStart(2, '0')}.svg`, P = typeof g.pacote === 'object' && g.pacote ? g.pacote.id : g.pacote;
          return `<div class="box flow dl-card">
              <div class="dl-prev dl-el"><img src="${f}" alt="${g.nome || ''}" onerror="this.remove()"></div>
              <div class="dl-ttl">${g.nome || `Elemento ${i + 1}`}</div>
              <div class="dl-btns">${P ? EF.map((x) => `<a class="btn accent" href="${ed}/${P}-${x}.zip" download>↓ ${x.toUpperCase()}</a>`).join('') : `<a class="btn accent" href="${f}" download>↓ SVG</a>`}</div>
            </div>`;
        };
        const blkEl = EL.length ? T.opt('dl-elementos', 'Downloads · Elementos gráficos', `<div class="box flow">
            ${T.lbl('Elementos gráficos')}
            ${T.hint('Cada botão baixa um .zip com todas as peças e cores do elemento no formato escolhido.')}
            <div class="grid cols-3">${EL.map(elCard).join('')}</div>
          </div>`) : '';
        return `<div class="flow">${sigs}${blkFonts}${blkEl}${blkTpl}</div>`;
      },
    },
  ];
  window.VIS_SECTIONS.forEach((s) => { s.part = s.group === 'Recursos' ? 'recursos' : 'vis'; if (INFO[s.id] && !s.info) s.info = INFO[s.id]; });
})();
