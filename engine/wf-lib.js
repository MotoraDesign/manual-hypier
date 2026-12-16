/* ============================================================
   MOTOR · biblioteca de blocos (não editar por marca)
   Tudo que é específico da marca vem de window.BRAND (content/brand.js).
   Uso nos arquivos de content/: T.body(), T.cards(), T.swatch()…
   ============================================================ */
(function () {
  const B = () => window.BRAND || {};

  window.isDark = function (hex) {
    const c = String(hex || '').replace('#', '');
    if (c.length < 6) return false;
    const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 150;
  };
  const fg = (hex) => (window.isDark(hex) ? '#fff' : '#1a1a1a');
  const emph = (s, tag) => String(s || '').replace(/\*(.+?)\*/g, `<${tag}>$1</${tag}>`);

  const T = {
    /* ---- texto ---- */
    body: (t) => `<p class="copytext">${t}</p>`,
    lead: (t) => `<p class="copytext lead">${t}</p>`,
    lbl: (t, info) => `<div class="lbl">${t}${info ? T.info(info) : ''}</div>`,
    /* ícone (i) com hover: info = { what: 'O que é esse texto?', why: 'Para que serve?' } */
    info(info) {
      if (!info || (!info.what && !info.why)) return '';
      const row = (k, v) => v ? `<span class="info-row"><span class="info-k">${k}</span><span class="info-v">${v}</span></span>` : '';
      return `<span class="info" tabindex="0" role="button" aria-label="Sobre este texto"><span class="info-i" aria-hidden="true">i</span><span class="info-pop" role="tooltip">${row('O que é esse texto?', info.what)}${row('Para que serve?', info.why)}${info.more ? row(info.moreLabel || 'Saiba mais', info.more) : ''}</span></span>`;
    },
    hint: (t) => `<div class="hint">${t}</div>`,
    /* legenda opcional com chave fixa: vazia = não aparece; no modo edição vira "Adicionar legenda" (overrides.caps[key]) */
    cap(key, text) {
      const o = ((window.OVERRIDES || {}).caps || {})[key], t = o !== undefined ? o : (text || '');
      return `<figcaption class="hint" style="margin:10px 0 0" data-cap="${key}" data-cap-def="${String(text || '').replace(/"/g, '&quot;').replace(/\[/g, '&#91;')}" data-noedit${t ? '' : ' hidden'}>${t}</figcaption>`;
    },
    /* "da Hypier" / "do Nubank" / "de Motora": usa brand.article ('a', 'o' ou vazio) */
    de: () => { const B = window.BRAND || {}; return ({ a: 'da ', o: 'do ' }[B.article] || 'de ') + B.name; },
    /* bloco opcional: pode ser ocultado em "Módulos do projeto" (fica salvo como opt:<id>) */
    opt(id, label, html) {
      (T.__opts = T.__opts || []).push({ id, label, page: T.__sec ? T.__sec.label : '', sec: T.__sec ? T.__sec.id : '' });
      return `<div data-opt="${id}">${html}</div>`;
    },
    tag: (t, muted) => `<span class="part-tag${muted ? ' muted' : ''}">${t}</span>`,
    chips: (arr) => `<div class="chips">${arr.map((t) => `<span class="chip">${t}</span>`).join('')}</div>`,

    /* ---- grade de cards [título, texto] ---- */
    cards(list, cols = 2, lead = false) {
      return `<div class="grid cols-${cols}">${list.map(([t, d]) => `
        <div class="box flow"><div class="lbl">${t}</div><p class="copytext${lead ? ' lead' : ''}">${d}</p></div>`).join('')}</div>`;
    },

    /* ---- tabela: headers[], rows[] (array de células ou { group:'rótulo' }), cols = grid-template-columns ---- */
    table(headers, rows, cols) {
      const st = cols ? ` style="grid-template-columns:${cols}"` : '';
      return `<div class="ntable">
        <div class="nt-head"${st}>${headers.map((h) => `<span>${h}</span>`).join('')}</div>
        ${rows.map((r) => Array.isArray(r)
          ? `<div class="nt-row"${st}>${r.map((c, i) => `<span${headers[i] ? ` data-th="${headers[i]}"` : ''}>${c}</span>`).join('')}</div>`
          : `<div class="nt-group">${r.group}</div>`).join('')}
      </div>`;
    },

    /* ---- árvore de decisão interativa: def = { title, start: nó, outcomes: {n: texto} } ---- */
    decisionTree(def) {
      window.__DT = window.__DT || {};
      const id = 'dt' + Object.keys(window.__DT).length;
      window.__DT[id] = def;
      const all = Object.entries(def.outcomes || {}).map(([n, t]) => `<div class="dt-card"><span class="dt-n">${n}</span><p class="copytext">${t}</p></div>`).join('');
      return `<div class="box flow" data-dt="${id}" data-path="">
        ${def.title ? T.lbl(def.title) : ''}
        <div class="dt-steps">${T.dtSteps(def, [])}</div>
        ${all ? `<details class="dt-all"><summary>Ver todos os resultados</summary><div class="grid cols-3" style="margin-top:14px">${all}</div></details>` : ''}
      </div>`;
    },
    dtSteps(def, path) {
      let node = def.start, html = '', i = 0;
      while (node && typeof node === 'object') {
        const chosen = path[i];
        html += `<div class="dt-step"><div class="dt-q"><span class="dt-qn">${i + 1}</span>${node.q}</div><div class="dt-opts">${node.a.map(([label], j) =>
          `<button type="button" class="dt-opt${chosen === j ? ' on' : chosen != null ? ' off' : ''}" data-dt-step="${i}" data-dt-ans="${j}">${label}</button>`).join('')}</div></div>`;
        if (chosen == null) return html;
        node = node.a[chosen][1]; i++;
      }
      const n = node;
      return html + `<div class="dt-result"><span class="dt-n">${n}</span><div class="flow" style="flex:1"><div class="lbl" style="margin:0">Resultado</div><p class="copytext">${(def.outcomes || {})[n] || ''}</p></div><button type="button" class="btn" data-dt-reset>↺ Recomeçar</button></div>`;
    },

    /* ---- repositório de links interativo ----
       def = { id, categories:[...], seed:[{ title, url, cat, note }] }
       Itens adicionados pelo usuário ficam salvos no navegador (localStorage).
       "Exportar" baixa um JSON para colar em seed e tornar permanente. */
    linkRepo(def) {
      window.__REPO = window.__REPO || {};
      window.__REPO[def.id] = def;
      const cats = def.categories || [];
      return `<div class="box flow repo" data-repo="${def.id}">
        <form class="repo-form" data-repo-form>
          <input name="title" type="text" placeholder="Título do conteúdo" required>
          <input name="url" type="url" placeholder="https://…" required>
          ${cats.length ? `<select name="cat">${cats.map((c) => `<option>${c}</option>`).join('')}</select>` : ''}
          <input name="note" type="text" placeholder="Por que é referência? (opcional)">
          <button class="btn accent" type="submit">+ Adicionar</button>
        </form>
        <div class="hint repo-status" data-repo-status style="margin:0"></div>
        <div class="repo-bar">
          <div class="repo-filter" data-repo-filter>${['Todos', ...cats].map((c, i) => `<button type="button" data-cat="${i ? c : ''}"${i ? '' : ' class="on"'}>${c}</button>`).join('')}</div>
          <button class="btn" type="button" data-repo-export>↓ Exportar</button>
        </div>
        <div class="repo-list" data-repo-list></div>
      </div>`;
    },

    /* ---- figura e fundo: contraste (WCAG) ---- */
    contrast(a, b) {
      const lum = (hex) => {
        const c = String(hex).replace('#', '');
        const ch = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
        return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
      };
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return (l1 + 0.05) / (l2 + 0.05);
    },
    colorName(hex, all) {
      const c = (all || []).find((x) => x.hex.toUpperCase() === String(hex).toUpperCase());
      return c ? c.name : hex;
    },
    /* grafismos disponíveis (arquivos SVG de 1 cor): logos.grafismos (lista) ou logos.grafismo (um só) */
    ffShapes: () => { const l = B().logos || {}; return (Array.isArray(l.grafismos) ? l.grafismos : (l.grafismo ? [l.grafismo] : [])).filter(Boolean); },
    /* grafismo recolorível dos exemplos: arquivo escolhido (src) ou o primeiro da lista > logos.grafismoSvg (inline) > símbolo */
    ffShape(color, src) {
      if (src === 'none' || !color) return '';
      const l = B().logos || {}, list = T.ffShapes(), f = src && list.includes(src) ? src : list[0];
      if (f) return `<span class="ff-shape ff-mask" style="background:${color}; -webkit-mask-image:url('${f}'); mask-image:url('${f}')"></span>`;
      if (l.grafismoSvg) return `<span class="ff-shape" style="color:${color}">${l.grafismoSvg}</span>`;
      if (l.simboloSvg) return `<span class="ff-shape" style="color:${color}">${l.simboloSvg}</span>`;
      return `<span class="ff-shape ff-mask" style="background:${color}; -webkit-mask-image:url('${l.simbolo || ''}'); mask-image:url('${l.simbolo || ''}')"></span>`;
    },
    /* exemplos de impacto / manchas densas: [{ bg, figure, text, shape?, colors? }]. shape = arquivo de logos.grafismos ('none' = sem grafismo); colors = cores da composição (lateral); vazio = fundo, grafismo e texto */
    ffCombos(kind, ov) {
      const o = ov !== undefined ? ov : ((window.OVERRIDES || {}).ffcombos || {})[kind];
      const FF = (B().colors || {}).figuraFundo || {};
      return (Array.isArray(o) ? o : ((FF[kind] || {}).combos || [])).map((c) => ({ bg: c.bg, figure: c.figure, text: c.text, shape: c.shape || '', colors: Array.isArray(c.colors) && c.colors.length ? c.colors.slice() : [c.bg, c.shape === 'none' ? '' : c.figure, c.text].filter(Boolean) }));
    },
    /* texto do bloco, tirado do primeiro exemplo da lista */
    ffComboText(kind, list, all) {
      const c = list[0]; if (!c) return '';
      all = all || T.ffPalette();
      const n = (h) => `<b>${String(T.colorName(h, all)).toLowerCase()}</b>`;
      const what = { impacto: 'layouts de impacto', denso: 'manchas gráficas densas' }[kind] || 'esses layouts';
      const txt = kind === 'denso' ? 'mancha gráfica' : 'títulos', fig = c.shape !== 'none' && c.figure;
      return `Para ${what}, recomenda-se como cor de fundo o ${n(c.bg)} com ${txt} em ${n(c.text)}${fig ? ` e elementos em ${n(c.figure)}` : ''}.${list.length > 1 ? ' As demais combinações abaixo também são possíveis.' : ''}`;
    },
    /* tile "Aa": fundo + grafismo + texto + cores da composição, gerado das cores (sem imagem) */
    comboTile(combo, all, kind) {
      all = all || T.ffPalette();
      const nm = (h) => T.colorName(h, all);
      const sw = (h) => `<button type="button" class="swcopy" data-copy="${h}" title="Copiar ${h}" style="background:${h}; color:${fg(h)}; font-size:11px">${nm(h)}<br>${h}</button>`;
      const cols = combo.colors && combo.colors.length ? combo.colors : [combo.bg, combo.figure, combo.text];
      const fig = combo.shape !== 'none' && combo.figure;
      return `<figure class="ff-combo${kind ? ` k-${kind}` : ''}">
        <div class="ff-tile">
          <div class="ff-main" style="background:${combo.bg}">
            ${T.ffShape(combo.figure, combo.shape)}
            <span class="ff-aa" style="color:${combo.text}">Aa</span>
          </div>
          <div class="ff-side" title="Cores da composição">${cols.map(sw).join('')}</div>
        </div>
        <figcaption class="hint" style="margin:0">${fig ? `Grafismo em <b>${nm(combo.figure)}</b> e texto` : 'Texto'} em <b>${nm(combo.text)}</b> sobre fundo <b>${nm(combo.bg)}</b>.</figcaption>
      </figure>`;
    },
    /* ---- cores por layout: [{ colors:['#hex',...], pct:[60,30,10] }] (aceita o formato antigo ['#hex',...]) ---- */
    ffPalette: () => { const C = B().colors || {}; return [...(C.principais || []), ...(C.secundarias || []), ...(C.neutras || [])]; },
    ffNorm(l) {
      const colors = Array.isArray(l) ? l.slice() : ((l && l.colors) || []).slice();
      let pct = !Array.isArray(l) && l && Array.isArray(l.pct) && l.pct.length === colors.length ? l.pct : colors.map((_, i) => (i ? 1 : 2));
      const s = pct.reduce((a, b) => a + (+b || 0), 0) || 1;
      pct = pct.map((p) => Math.round(((+p || 0) * 100) / s));
      if (pct.length) pct[0] += 100 - pct.reduce((a, b) => a + b, 0);
      return { colors, pct };
    },
    /* lista final: ajuste publicado no modo edição (overrides.fflayouts) ou brand.js */
    ffLayouts(ov) {
      const o = ov !== undefined ? ov : (window.OVERRIDES || {}).fflayouts;
      return (Array.isArray(o) ? o : ((B().colors || {}).figuraFundo || {}).layouts || []).map(T.ffNorm);
    },
    /* faixa de cores de um layout: largura de cada cor = proporção */
    layoutStrip(l, all) {
      l = T.ffNorm(l); all = all || T.ffPalette();
      return `<div class="ff-strip">${l.colors.map((h, i) => `<button type="button" class="swcopy" data-copy="${h}" title="${T.colorName(h, all)} · ${h} · ${l.pct[i]}% · copiar" style="flex:${l.pct[i] || 1} 1 0; background:${h}; color:${fg(h)}"><span>${T.colorName(h, all)}<br><small>${h}</small><b class="ff-pct">${l.pct[i]}%</b></span></button>`).join('')}</div>`;
    },
    /* regra (até X cores, X = maior combinação) + faixas. Tudo automático: não editável como texto */
    ffBlock(list, all) {
      const max = Math.max(0, ...list.map((l) => l.colors.length));
      return `<div class="ff-rule"><span class="ff-num">Até ${max || '[preencher]'} ${max === 1 ? 'cor' : 'cores'} da paleta num mesmo layout</span><p class="hint">Abaixo, as principais combinações e suas devidas proporções.</p></div>
        <div class="grid cols-2" data-ff-list>${list.map((l) => T.layoutStrip(l, all)).join('')}</div>`;
    },
    /* matriz: uma faixa por fundo; figuras ordenadas do maior para o menor contraste; abaixo do mínimo não aparece */
    /* ov (modo edição / overrides.ffmatrix): { BGHEX: [figuras escolhidas] } substitui o cálculo automático daquela faixa */
    contrastMatrix(all, ff = {}, ov) {
      const min = ff.minContrast || 3;
      ov = ov || (window.OVERRIDES || {}).ffmatrix || {};
      const paper = (B().ui || {}).paper || '#FFFFFF';
      const hidden = (bg, c) => Object.entries(ff.overrides || {}).some(([k, v]) => v === 'evitar' && k.toUpperCase() === `${bg}|${c}`.toUpperCase());
      const bgs = ff.backgrounds && ff.backgrounds.length ? ff.backgrounds.map((h) => all.find((c) => c.hex.toUpperCase() === h.toUpperCase())).filter(Boolean) : all;
      return `<div class="ff-matrix">${bgs.map((bg) => {
        const figs = all.filter((c) => c.hex.toUpperCase() !== bg.hex.toUpperCase())
          .map((c) => ({ ...c, r: T.contrast(bg.hex, c.hex) }))
          .filter((c) => { const pick = ov[bg.hex.toUpperCase()]; return Array.isArray(pick) ? pick.some((h) => h.toUpperCase() === c.hex.toUpperCase()) : c.r >= min && !hidden(bg.hex, c.hex); })
          .sort((a, b) => b.r - a.r);
        return `<div class="ff-row${T.contrast(bg.hex, paper) < 1.25 ? ' near-paper' : ''}" data-ff-bg="${bg.hex.toUpperCase()}" style="background:${bg.hex}; color:${fg(bg.hex)}">
          <span class="ff-row-name">${bg.name}<br><small style="font-weight:500; opacity:.8">${bg.hex}</small></span>
          <div class="ff-dots">${figs.map((c) => (c.r < min
            ? `<button type="button" class="ff-dot low" data-copy="${c.hex}" aria-label="${c.name} · ${c.hex} · combinação de baixo contraste"><i style="background:${c.hex}"></i><span class="ff-warn" aria-hidden="true">!</span><span class="ff-tip" role="tooltip">Combinação de baixo contraste. Utilize apenas para elementos não essenciais do layout.</span><small>${c.r.toFixed(1)}:1</small></button>`
            : `<button type="button" class="ff-dot" data-copy="${c.hex}" title="${c.name} · ${c.hex} · copiar"><i style="background:${c.hex}"></i><small>${c.r.toFixed(1)}:1</small></button>`)).join('')}</div>
        </div>`;
      }).join('')}</div>`;
    },

    /* ---- aplicação da marca ---- */
    logoArt(c1, c2) {
      const L = B().logos || {};
      if (L.principalSvg) return `<span class="ap-logo" style="--c1:${c1}; --c2:${c2 || c1}">${L.principalSvg}</span>`;
      return `<span class="ap-logo ap-mask" style="background:${c2 || c1}; -webkit-mask-image:url('${L.principal}'); mask-image:url('${L.principal}')"></span>`;
    },
    apEval(bg, c1, c2, A = {}) {
      const U = (h) => String(h).toUpperCase();
      if (U(c2) === U(bg) || U(c1) === U(bg)) return 'skip';
      const key = `${U(bg)}|${U(c1)}|${U(c2)}`;
      const ov = Object.entries(A.overrides || {}).find(([k]) => U(k) === key);
      if (ov) return ov[1];
      return T.contrast(bg, c2) >= (A.minContrast || 3) && T.contrast(bg, c1) >= (A.minSecondary || 1.8) ? 'ok' : 'no';
    },
    apTile(bg, c1, c2, state, extra = '') {
      return `<div class="ap-tile${state === 'no' ? ' no' : ''}" style="background-color:${bg}${extra}">${T.logoArt(c1, c2)}</div>`;
    },
    /* todas as combinações fundo × cor de logo de um grupo, em grade de 6 por linha */
    apGroup(pairs, A = {}) {
      const tiles = [];
      (A.backgrounds || []).forEach((bg) => pairs.forEach(([c1, c2]) => {
        const st = T.apEval(bg, c1, c2, A);
        if (st !== 'skip') tiles.push(T.apTile(bg, c1, c2, st));
      }));
      return `<div class="ap-grid">${tiles.join('')}</div>`;
    },
    /* ---- Aplicação da marca: arquivos reais da assinatura principal (assets/logos/assinaturas/<principal>-<versão>.svg) ---- */
    slug: (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    apSig: () => ((B().signatures || [])[0] || {}).id || 'horizontal',
    apFile: (ver) => `${B().signaturesDir || 'assets/logos/assinaturas'}/${T.apSig()}-${ver}.svg`,
    /* versões de cada grupo: colorida = principal; positivo e negativo; monocromática = uma versão por cor da paleta (arquivo com o nome da cor) */
    apVersions(kind) {
      if (kind === 'colorido') return ['principal'];
      if (kind === 'pn') return ['positivo', 'negativo'];
      const fixed = ['principal', 'positivo', 'negativo'];
      return T.ffPalette().map((c) => T.slug(c.name)).filter((v, i, a) => v && a.indexOf(v) === i && !fixed.includes(v));
    },
    apVerLabel(ver) {
      const c = T.ffPalette().find((x) => T.slug(x.name) === ver);
      return c ? c.name : ({ principal: 'Principal', positivo: 'Positivo', negativo: 'Negativo' }[ver] || ver);
    },
    /* estado de uma combinação: ajuste do modo edição (ok / no / off) ou automático (pelo contraste do arquivo) */
    apOv: (ov) => ov || (window.OVERRIDES || {}).ap || {},
    apTileImg(bg, ver, st, extra = '', fixed) {
      const paper = (B().ui || {}).paper || '#FFFFFF';
      return `<div class="ap-tile${st === 'no' ? ' no' : ''}${!extra && T.contrast(bg, paper) < 1.25 ? ' near-paper' : ''}" data-ap="${String(bg).toUpperCase()}|${ver}"${st ? ` data-ap-st="${st}"` : ''}${fixed ? ' data-ap-fixed' : ''} style="background-color:${bg}${extra}"><img class="ap-img" src="${T.apFile(ver)}" alt="${T.apVerLabel(ver)}" onload="T.__apLoad(this)" onerror="T.__apMiss(this)"></div>`;
    },
    apTiles(kind, ov) {
      /* positivo e negativo: sempre só sobre branco e preto */
      const o = T.apOv(ov), bgs = kind === 'pn' ? ['#FFFFFF', '#000000'] : [...new Set(T.ffPalette().map((c) => c.hex.toUpperCase()))];
      const out = [];
      T.apVersions(kind).forEach((ver) => bgs.forEach((bg) => { const st = o[`${bg}|${ver}`] || ''; if (st !== 'off') out.push(T.apTileImg(bg, ver, st)); }));
      return out.join('');
    },
    apGroup: (kind, ov) => `<div class="ap-grid" data-ap-group="${kind}">${T.apTiles(kind, ov)}</div>`,
    /* principais variações: [{ bg, vers:['principal', ...], label? }] */
    apHL(list) {
      const o = Array.isArray(list) ? list : (window.OVERRIDES || {}).aphl;
      const A = (B().colors || {}).aplicacao || {};
      const l = Array.isArray(o) ? o : (Array.isArray(A.destaques) && A.destaques.length && A.destaques[0].vers ? A.destaques : [{ bg: '#FFFFFF', vers: ['principal', 'positivo'] }, { bg: '#000000', vers: ['negativo'] }]);
      return l.map((d) => ({ bg: d.bg, vers: (d.vers || []).slice(), label: d.label || '' }));
    },
    apHLHtml(list) {
      const paper = (B().ui || {}).paper || '#FFFFFF';
      return T.apHL(list).map((d) => `<div class="ap-feature${T.contrast(d.bg, paper) < 1.25 ? ' near-paper' : ''}" data-ap-hl-item style="background:${d.bg}; color:${window.isDark && window.isDark(d.bg) ? '#fff' : '#1a1a1a'}${d.vers.length > 1 ? '; grid-column:1 / -1' : ''}">
            <span class="ap-fl">${d.label || `Fundo ${String(T.colorName(d.bg, T.ffPalette())).toLowerCase()}`}</span>
            <div class="ap-flogos">${d.vers.map((v) => `<img class="ap-img" src="${T.apFile(v)}" alt="${T.apVerLabel(v)}" onerror="this.remove()">`).join('')}</div>
          </div>`).join('');
    },
    /* sobre fotos: foto em P&B, metade esquerda com véu preto 70% + negativa, metade direita com véu branco 70% + positiva */
    apPhoto: (src) => `<div class="ap-photo"><img class="ap-ph" src="${src}" alt="foto de exemplo" data-ph="foto de exemplo · ${src}" onerror="T.__missing(this, 320)"><div class="ap-ph-half dk"><img class="ap-ph-logo" src="${T.apFile('negativo')}" alt="Negativo" onerror="this.remove()"></div><div class="ap-ph-half lt"><img class="ap-ph-logo" src="${T.apFile('positivo')}" alt="Positivo" onerror="this.remove()"></div></div>`,
    /* "priorize a aplicação em X e Y": cores de fundo das principais variações */
    apHLText(list) {
      const pal = T.ffPalette(), n = [...new Set(T.apHL(list).map((d) => String(T.colorName(d.bg, pal)).toLowerCase()))];
      const cores = n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0] || '[preencher]';
      return `As assinaturas ${T.de()} possuem variações de cores, recomendadas para diferentes contextos e tipos de fundo. Sempre que possível, priorize a aplicação em <b>${cores}</b>, por garantir melhor legibilidade e consistência visual.`;
    },
    /* escala de cinza: positivo até 50% de preto, negativo a partir de 60% */
    grayScale() {
      const g = (p) => { const v = Math.round(255 * (1 - p / 100)).toString(16).padStart(2, '0'); return `#${v}${v}${v}`; };
      const side = (main, steps, ver, txt) => `<div class="gs-side">
          <p class="gs-txt">${txt}</p>
          <div class="gs-bar"><div class="gs-main" style="background:${g(main)}"><img class="gs-logo" src="${T.apFile(ver)}" alt="${T.apVerLabel(ver)}" onerror="this.remove()"></div>${steps.map((p) => `<div class="gs-step" style="background:${g(p)}"></div>`).join('')}</div>
          <div class="gs-lbls"><span class="gs-main">${main}%</span>${steps.map((p) => `<span class="gs-step">${p}%</span>`).join('')}</div>
        </div>`;
      return `<div class="gs">${side(50, [40, 30, 20, 10], 'positivo', 'Em fundos com 50% de preto ou menos, a marca pode ser aplicada em sua versão positiva.')}${side(100, [90, 80, 70, 60], 'negativo', 'Em fundos com 60% de preto ou mais, a marca pode ser aplicada em sua versão negativa.')}</div>`;
    },
    /* Downloads: prévia da assinatura num fundo que contraste com ela (logo claro → fundo escuro) */
    __dlBg(img) { T.__apFileColors(img.getAttribute('src')).then((cols) => { if (!cols) return; const max = Math.max(...cols.map((c) => T.contrast('#FFFFFF', c))); img.parentElement.style.background = max < 1.5 ? '#111111' : '#FFFFFF'; }); },
    /* cores usadas num SVG (para o contraste automático) */
    __apColors: {},
    __apFileColors(src) {
      if (!T.__apColors[src]) T.__apColors[src] = fetch(src).then((r) => (r.ok ? r.text() : '')).then((t) => {
        const norm = (h) => { h = h.toLowerCase(); if (h === 'white') return '#ffffff'; if (h === 'black') return '#000000'; if (/^#[0-9a-f]{3}$/.test(h)) h = '#' + h.slice(1).split('').map((c) => c + c).join(''); return /^#[0-9a-f]{6}$/.test(h) ? h : null; };
        const found = [...t.matchAll(/(?:fill|stroke)\s*[:=]\s*["']?\s*(#[0-9a-fA-F]{3,6}\b|white|black)/g)].map((m) => norm(m[1])).filter(Boolean);
        return t ? [...new Set(found.length ? found : ['#000000'])] : null;
      }).catch(() => null);
      return T.__apColors[src];
    },
    __apLoad(img) {
      const tile = img.closest('.ap-tile'); if (!tile || tile.hasAttribute('data-ap-fixed') || tile.dataset.apSt) return;
      const A = (B().colors || {}).aplicacao || {}, bg = tile.dataset.ap.split('|')[0];
      T.__apFileColors(img.getAttribute('src')).then((cols) => {
        if (!cols || tile.dataset.apSt) return;
        const r = cols.map((c) => T.contrast(bg, c)), max = Math.max(...r), min = Math.min(...r);
        if (max < 1.15) { tile.dataset.apAuto = 'skip'; tile.hidden = true; T.__apEmpty(tile); return; }
        tile.dataset.apAuto = max >= (A.minContrast || 3) && min >= (A.minSecondary || 1.8) ? 'ok' : 'no';
        tile.classList.toggle('no', tile.dataset.apAuto === 'no');
      });
    },
    __apMiss(img) { const tile = img.closest('.ap-tile'); if (!tile) return; tile.dataset.apAuto = 'missing'; tile.hidden = true; T.__apEmpty(tile); },
    /* grupo sem nenhuma combinação (ex.: marca sem versão colorida) some da página */
    __apEmpty(tile) {
      const g = tile.closest('[data-ap-group]'); if (!g) return;
      const box = g.closest('.box'); if (box && ![...g.children].some((t) => !t.hidden)) box.hidden = !document.body.classList.contains('adm');
    },
    /* fundos livres e fotos: positivo (preto) ou negativo (branco), o de maior contraste */
    apFree(ex) {
      if (ex.photo) return T.apTileImg('#9AA3AE', String(ex.logo).toUpperCase() === '#FFFFFF' ? 'negativo' : 'positivo', 'ok', `; background-image:url('${ex.photo}')`, true);
      const logo = ex.logo || (T.contrast(ex.bg, '#000000') >= T.contrast(ex.bg, '#FFFFFF') ? '#000000' : '#FFFFFF');
      return T.apTileImg(ex.bg, logo.toUpperCase() === '#FFFFFF' ? 'negativo' : 'positivo', 'ok', '', true);
    },

    /* ---- imagens ---- */
    img: (tag, h = 140) => `<div class="imgph" style="min-height:${h}px"><span class="tag">${tag}</span></div>`,
    photo(src, caption, h = 200) {
      const ph = (caption || 'foto') + (src ? ` · ${src}` : '');
      const inner = src
        ? `<div class="box flush"><img src="${src}" alt="${caption || ''}" data-ph="${ph}" style="width:100%; height:${h}px; object-fit:cover; display:block" onerror="T.__missing(this, ${h})"></div>`
        : T.img(ph, h);
      return `<figure style="margin:0; display:flex; flex-direction:column; gap:6px">${inner}${caption ? `<figcaption class="hint" style="margin:0">${caption}</figcaption>` : ''}</figure>`;
    },
    /* imagem sem legenda (diagramas, exemplos, peças) */
    /* pos (opcional) = enquadramento do recorte, ex.: 'center 30%' ou 'center top' */
    /* h = altura em px OU proporção ('16/9'): com proporção a imagem acompanha a largura e não corta se o arquivo tiver o mesmo formato */
    pic: (src, alt, h = 200, pos) => {
      const r = typeof h === 'string' && h.includes('/');
      return `<div class="box flush"><img src="${src}" alt="${alt || ''}" data-ph="${(alt || 'imagem')} · ${src}" style="width:100%; ${r ? `aspect-ratio:${h}; height:auto` : `height:${h}px`}; object-fit:cover;${pos ? ` object-position:${pos};` : ''} display:block" onerror="T.__missing(this, ${r ? 320 : h})"></div>`;
    },
    /* trio: 1 imagem grande + 2 menores empilhadas ao lado. items = [{ src, alt, pos? }] (3 itens) */
    trio: (items, h = 200) => `<div class="trio">${items.map((it, i) => T.pic(it.src, it.alt, i ? h : h * 2 + 24, it.pos)).join('')}</div>`,
    /* grade de fotos reordenável no modo edição (arrastar). list = [{ src, alt }]; mesmo group = pode trocar de bloco */
    pics: (group, list, h = 300, cols = 3, tone = '') => `<div class="grid cols-${cols}${tone ? ` pics-${tone}` : ''}" data-sort="${group}">${list.map((it) => `<div data-sitem="${it.src}">${T.pic(it.src, it.alt, h)}</div>`).join('')}</div>`,
    /* imagem inteira (sem corte) num quadro de proporção fixa: diagramas, grids */
    fit: (src, alt, ratio = '16/9') => `<div class="box fitbox" style="aspect-ratio:${ratio}"><img src="${src}" alt="${alt || ''}" data-ph="${(alt || 'imagem')} · ${src}" onerror="T.__missing(this, 240)"></div>`,
    /* simulação de documento (linhas em cinza, claro ou escuro conforme o tema) com o logo + arejamento no canto inferior direito */
    docmock: (src, alt) => `<div class="box docmock"><div class="dm-lines">${'<span></span>'.repeat(9)}</div><img class="dm-logo" src="${src}" alt="${alt || ''}" data-ph="${(alt || 'imagem')} · ${src}" onload="T.__dm(this)" onerror="T.__missing(this, 120)"></div>`,
    /* linhas justificadas: as que passam na altura do logo terminam pouco antes dele (refaz ao mudar de tamanho/aparecer) */
    __dm(img) {
      const box = img.closest('.docmock'); if (!box) return;
      const fit = () => {
        const r = img.getBoundingClientRect(); if (!r.width) return;
        const gap = Math.max(10, r.height * 0.18);
        box.querySelectorAll('.dm-lines span').forEach((sp) => {
          sp.style.width = '';
          const s = sp.getBoundingClientRect();
          if (s.bottom > r.top - gap) sp.style.width = Math.max(0, r.left - gap - s.left) + 'px';
        });
      };
      if (!box.__dmObs && window.ResizeObserver) { box.__dmObs = new ResizeObserver(fit); box.__dmObs.observe(box); }
      fit();
    },
    /* alinhamento: página com linhas justificadas, logo encaixado à esquerda / centro / direita e eixo pontilhado.
       src = arquivo da assinatura (tenta positivo, depois principal). key identifica o quadro (ajuste fino do logo no modo edição) */
    alignmock: (src, pos, key, alt) => `<div class="box alignmock al-${pos}" data-alk="${key}"><div class="al-col"><img class="al-logo" src="${src}" alt="${alt || ''}" draggable="false" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=this.src.replace('-positivo.svg','-principal.svg')}"><div class="al-lines">${'<span></span>'.repeat(40)}</div><span class="al-axis"></span></div></div>`,
    /* redução: valores = brand.js (reduceBy, signatures[].minPrint/minDigital) + ajustes publicados (overrides.reduce) */
    reduceState(ov) {
      const B = window.BRAND || {}; ov = ov || (window.OVERRIDES || {}).reduce || {};
      const by = ov.by || B.reduceBy || 'largura';
      const get = (id) => { const s = (B.signatures || []).find((x) => x.id === id) || {}, o = (ov.sig || {})[id] || {}; return { print: o.print != null ? o.print : (s.minPrint != null ? s.minPrint : ''), digital: o.digital != null ? o.digital : (s.minDigital != null ? s.minDigital : '') }; };
      return { by, get };
    },
    __redLabel: (v) => [v.print !== '' ? `${v.print} mm` : '[preencher] mm', v.digital !== '' ? `${v.digital} px` : '[preencher] px'].join(' · '),
    /* quadro nativo: logo com a cota pontilhada na largura (acima) ou na altura (à esquerda) */
    reducemock: (src, id, st, alt) => `<div class="box reducemock rd-${st.by}" data-red-sig="${id}"><div class="rd-wrap"><span class="rd-line"></span><span class="rd-lab">${T.__redLabel(st.get(id))}</span><img class="rd-logo" src="${src}" alt="${alt || ''}" draggable="false" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=this.src.replace('-positivo.svg','-principal.svg')}"></div></div>`,
    /* atualiza a página de redução sem re-renderizar (modo edição) */
    __redPaint(page, st) {
      page.querySelectorAll('[data-red-by]').forEach((x) => { x.textContent = st.by; });
      page.querySelectorAll('.reducemock[data-red-sig]').forEach((m) => {
        m.classList.toggle('rd-largura', st.by === 'largura'); m.classList.toggle('rd-altura', st.by === 'altura');
        const v = st.get(m.dataset.redSig), lab = m.querySelector('.rd-lab'); if (lab) lab.textContent = T.__redLabel(v);
        const card = m.closest('.sig-card'); if (card) { const c = card.querySelectorAll('.rd-chip'); if (c[0]) c[0].textContent = `${v.print !== '' ? v.print : '[preencher]'} mm impresso`; if (c[1]) c[1].textContent = `${v.digital !== '' ? v.digital : '[preencher]'} px digital`; }
      });
    },
    /* o que evitar: card ✕ com imagem + texto. items = [{ src, text }]; a imagem i corresponde ao texto i */
    avoid: (items, cols = 3, group = 'evitar') => `<div class="grid cols-${cols}" data-sort="${group}">${items.map((it) => `<div class="dd no flow" data-sitem="${it.src}"><div class="hd"><span class="badge">✕</span></div>${T.pic(it.src, it.text.replace(/<[^>]+>/g, ''), 220)}${T.hint(it.text)}</div>`).join('')}</div>`,
    /* carrossel: imagem grande com setas + miniaturas. items = [{ src, cap }] */
    carousel(items, h = 520) {
      const ph = (src) => `<div class="car-ph">imagem · ${src}</div>`;
      const im = (it, i) => `<img src="${it.src}" alt="${it.cap || 'exemplo ' + (i + 1)}" onerror="this.style.display='none'">`;
      return `<div class="car" data-car="0">
        <div class="car-stage" style="height:${h}px">
          ${items.map((it, i) => `<figure class="car-slide${i ? '' : ' on'}">${ph(it.src)}${im(it, i)}</figure>`).join('')}
          <button type="button" class="car-nav prev" data-car-step="-1" aria-label="Anterior">‹</button>
          <button type="button" class="car-nav next" data-car-step="1" aria-label="Próxima">›</button>
          <span class="car-count">1 / ${items.length}</span>
        </div>
        <div class="car-cap hint">${items[0].cap || ''}</div>
        <div class="car-thumbs">${items.map((it, i) => `<button type="button" class="car-thumb${i ? '' : ' on'}" data-car-go="${i}" data-cap="${(it.cap || '').replace(/"/g, '&quot;').replace(/\[/g, '&#91;')}">${ph(String(i + 1).padStart(2, '0'))}${im(it, i)}</button>`).join('')}</div>
      </div>`;
    },
    /* ---- Grid para layouts: estrutura (colunas ou modular) desenhada a partir dos números do brand.js ----
       brand.js → grid.estrutura = { tipo:'colunas'|'modular', colunas, margem (fração da coluna/módulo), margemDentro, calha (fração), modulo (altura/largura) }
       A margem e a calha são medidas no quadrado de 1080 px e ficam com o mesmo tamanho em todos os formatos. */
    grid: {
      FORMATOS: [
        { id: 'quadrado', nome: 'Quadrado', w: 1080, h: 1080, uso: 'post de feed', exemplos: 3 },
        { id: 'retrato', nome: 'Retrato', w: 1080, h: 1350, uso: 'post vertical do feed', exemplos: 2 },
        { id: 'vertical', nome: 'Vertical', w: 1080, h: 1920, uso: 'stories e reels', exemplos: 3 },
        { id: 'horizontal', nome: 'Horizontal', w: 1920, h: 1080, uso: 'slides, vídeos e capas', exemplos: 3 },
        { id: 'banner', nome: 'Banner', w: 1584, h: 396, uso: 'capa de LinkedIn e banners de site', exemplos: 2 },
      ],
      DEF: { tipo: 'colunas', colunas: 12, margem: 1, margemDentro: false, calha: 0, modulo: 1 },
      /* config em uso: brand.js, por cima o ajuste do modo edição (overrides.gridcfg) */
      cfg(ov) {
        const G = (B().grid || {}), o = ov !== undefined ? ov : (window.__GRD !== undefined ? window.__GRD : (window.OVERRIDES || {}).gridcfg);
        const c = Object.assign({}, T.grid.DEF, G.estrutura || {}, o || {});
        c.colunas = Math.max(1, Math.round(+c.colunas || 1)); c.margem = Math.max(0, +c.margem || 0); c.calha = Math.max(0, +c.calha || 0); c.modulo = +c.modulo > 0 ? +c.modulo : 1;
        return c;
      },
      formatos() { const G = B().grid || {}; return Array.isArray(G.formatos) ? G.formatos : T.grid.FORMATOS; },
      ratio: (f) => { const g = (a, b) => (b ? g(b, a % b) : a), d = g(f.w, f.h); return `${f.w / d}:${f.h / d}`; },
      /* medidas: coluna de referência no quadrado de 1080; margem e calha fixas em px; colunas/linhas esticam em cada formato */
      geo(w, h, c) {
        const S = 1080, N = c.colunas, k = c.calha, dentro = c.margemDentro;
        const cb = dentro ? S / (N + (N - 1) * k) : S / (N + (N - 1) * k + 2 * c.margem);
        const m = c.margem * cb, gut = k * cb;
        const x0 = dentro ? 0 : m, x1 = dentro ? w : w - m, col = (x1 - x0 - (N - 1) * gut) / N;
        const xs = []; for (let i = 0; i < N; i++) { const a = x0 + i * (col + gut); xs.push([a, a + col]); }
        let ys = [];
        if (c.tipo === 'modular') {
          const y0 = dentro ? 0 : m, y1 = dentro ? h : h - m, H = y1 - y0, R = Math.max(1, Math.round((H + gut) / (col * c.modulo + gut))), row = (H - (R - 1) * gut) / R;
          for (let i = 0; i < R; i++) { const a = y0 + i * (row + gut); ys.push([a, a + row]); }
        }
        return { m, gut, col, cb, xs, ys };
      },
      /* desenho em SVG: diagrama (mode 'diag') ou camada sobre o layout (mode 'ov') */
      svg(f, c, mode) {
        const { w, h } = f, g = T.grid.geo(w, h, c), m = g.m, ov = mode === 'ov';
        const ln = (x1, y1, x2, y2, extra) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" vector-effect="non-scaling-stroke"${extra || ''}/>`;
        let s = '';
        /* calhas e linhas das colunas/linhas */
        if (g.gut > 0) { g.xs.slice(0, -1).forEach(([, b]) => { s += `<rect x="${b}" y="0" width="${g.gut}" height="${h}" class="gr-gut"/>`; }); g.ys.slice(0, -1).forEach(([, b]) => { s += `<rect x="0" y="${b}" width="${w}" height="${g.gut}" class="gr-gut"/>`; }); }
        const vx = new Set(), hy = new Set();
        g.xs.forEach(([a, b], i) => { if (i) vx.add(a); if (i < g.xs.length - 1 && g.gut > 0) vx.add(b); });
        g.ys.forEach(([a, b], i) => { if (i) hy.add(a); if (i < g.ys.length - 1 && g.gut > 0) hy.add(b); });
        vx.forEach((x) => { s += ln(x, 0, x, h, ' class="gr-col"'); });
        hy.forEach((y) => { s += ln(0, y, w, y, ' class="gr-col"'); });
        /* margens tracejadas e módulos de margem nos cantos */
        if (m > 0) {
          s += ln(m, 0, m, h, ' class="gr-mg"') + ln(w - m, 0, w - m, h, ' class="gr-mg"') + ln(0, m, w, m, ' class="gr-mg"') + ln(0, h - m, w, h - m, ' class="gr-mg"');
          [[0, 0], [w - m, 0], [0, h - m], [w - m, h - m]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="${m}" height="${m}" class="gr-corner"/>`; });
        }
        s += `<rect x="0" y="0" width="${w}" height="${h}" class="gr-frame" vector-effect="non-scaling-stroke"/>`;
        return `<svg class="gr-svg${ov ? ' gr-ov' : ''}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
      },
      /* texto automático a partir da estrutura */
      text(c) {
        const mod = c.tipo === 'modular', u = mod ? 'módulo' : 'coluna', N = c.colunas, g = T.grid.geo(1080, 1080, c), px = (v) => Math.round(v);
        const fr = (x, un) => ({ 0.25: `um quarto de ${un}`, 0.5: `${un === 'módulo' ? 'meio' : 'meia'} ${un}`, 1: `1 ${un}`, 1.5: `1,5 ${un}`, 2: `2 ${un}s`, 3: `3 ${un}s` })[x] || `${String(x).replace('.', ',')} ${un}`;
        const mg = c.margem > 0 ? `${fr(c.margem, u)} (${px(g.m)} px num quadrado de 1080 px)` : '';
        let t = mod
          ? `O grid é modular: ${N} colunas cruzadas por linhas formam módulos ${c.modulo === 1 ? 'quadrados' : 'retangulares'}. A quantidade de linhas muda em cada formato para manter a proporção dos módulos.`
          : (c.margemDentro ? `O grid divide o layout em ${N} colunas iguais, de ponta a ponta.` : `A área interna do layout se divide em ${N} colunas de conteúdo.`);
        if (mg) t += c.margemDentro ? ` A margem equivale a ${mg} e fica dentro das ${mod ? 'colunas e linhas' : 'colunas'} das bordas, nos quatro lados.` : ` Em volta, uma margem de ${mg} contorna os quatro lados.`;
        if (mg) t += ' Ela tem o mesmo tamanho em todos os formatos.';
        if (c.calha > 0) t += ` Entre as ${mod ? 'colunas e as linhas' : 'colunas'} há uma calha de ${fr(c.calha, u)} (${px(g.gut)} px).`;
        return [t, `Textos, imagens e elementos se alinham ${mod ? 'aos módulos' : 'às colunas'} e não ultrapassam a margem.`];
      },
      diagCard(f, c) {
        return `<figure class="box flow gr-card" style="margin:0; padding:16px">
          ${T.lbl(`${f.nome} · ${T.grid.ratio(f)}`)}
          <div class="gr-stage"><div class="gr-dg" style="aspect-ratio:${f.w} / ${f.h}; ${f.w / f.h > 200 / 180 ? 'width:100%' : 'height:100%'}">${T.grid.svg(f, c, 'diag')}</div></div>
          <figcaption class="hint" style="margin:0">${f.w} × ${f.h} px${f.uso ? ` · ${f.uso}` : ''}${c.tipo === 'modular' ? ` · ${c.colunas} × ${T.grid.geo(f.w, f.h, c).ys.length} módulos` : ''}</figcaption>
        </figure>`;
      },
      /* imagem do exemplo: .webp (recomendado), .svg, .jpg ou .png com o mesmo nome */
      ext(img) {
        const exts = ['webp', 'svg', 'jpg', 'png'], i = exts.indexOf(img.dataset.ext || 'webp') + 1;
        if (i < exts.length) { img.dataset.ext = exts[i]; img.src = `${img.dataset.gbase}.${exts[i]}`; return; }
        img.dataset.orig = `${img.dataset.gbase}.webp`; T.__missing(img, 260);
      },
      /* repinta texto, diagramas e camadas com a config dada (modo edição) */
      paint(root, ov) {
        const c = T.grid.cfg(ov), F = T.grid.formatos();
        (root || document).querySelectorAll('[data-gr-text]').forEach((el) => { el.innerHTML = T.grid.text(c).map(T.body).join(''); });
        (root || document).querySelectorAll('[data-gr-diag]').forEach((el) => { el.innerHTML = F.map((f) => T.grid.diagCard(f, c)).join(''); });
        (root || document).querySelectorAll('.gr-pic[data-gf]').forEach((p) => { const f = F.find((x) => x.id === p.dataset.gf); const o = p.querySelector('.gr-ov'); if (f && o) o.outerHTML = T.grid.svg(f, c, 'ov'); });
      },
    },
    /* Exemplos: o botão de baixar aponta para o arquivo que carregou de fato (.webp, .svg...) */
    exDl(img) { const a = img.closest('figure') && img.closest('figure').querySelector('.ex-dl'); if (!a) return; const u = img.currentSrc || img.src; a.href = u; a.download = decodeURIComponent(u.split('?')[0].split('/').pop()); },
    /* arquivo ainda não enviado → mostra o placeholder com o caminho esperado */
    /* assinatura sem arquivo nesta versão de cor: avisa no quadro e desativa o download (sem destruir o quadro) */
    __sigMissing(img) {
      img.style.display = 'none';
      const st = img.parentElement, page = img.closest('[data-sig-page]'), mode = page ? page.dataset.mode : '';
      if (!st.querySelector('.sig-none')) st.insertAdjacentHTML('beforeend', `<div class="sig-none">Esta assinatura não tem a versão <b>${window.SIGMODES ? window.SIGMODES.label(mode) : mode}</b>.</div>`);
      const card = img.closest('.sig-card'), a = card && card.querySelector(`a[data-sig-dl="${img.dataset.sig}"]`);
      if (a) { a.classList.add('disabled'); a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); }
    },
    __missing(img, h) {
      const box = img.parentElement;
      box.outerHTML = T.img(img.dataset.ph || img.alt, h).replace('class="imgph"', `class="imgph" data-src="${img.dataset.orig || img.getAttribute('src') || ''}"`);
    },
    logo: (src, alt, h = 120, bg = 'transparent') =>
      `<div class="logo-real" style="background:${bg}"><img src="${src}" alt="${alt}" style="height:${h}px"></div>`,

    /* ---- cores (sempre com copiar) ---- */
    swatch(name, hex, sub, rgb, cmyk) {
      return `
      <div class="swatch${T.contrast(hex, (B().ui || {}).paper || '#FFFFFF') < 1.25 ? ' near-paper' : ''}">
        <div class="fill" style="background:${hex}; color:${fg(hex)}"><span class="hexname">${name}</span></div>
        <div class="meta">
          ${sub ? `<span class="name">${sub}</span>` : ''}
          <button class="copybtn" type="button" data-copy="${hex}">${hex} ⧉</button>
          ${rgb ? `<button class="copybtn" type="button" data-copy="${rgb}">RGB ${rgb} ⧉</button>` : ''}
          ${cmyk ? `<button class="copybtn" type="button" data-copy="${cmyk}">CMYK ${cmyk} ⧉</button>` : ''}
        </div>
      </div>`;
    },
    /* objeto de cor do brand.js: {name, hex, pantone, rgb, cmyk, use} */
    color: (c) => T.swatch(c.name, c.hex, [c.use, c.pantone].filter(Boolean).join(' · '), c.rgb, c.cmyk),
    colors: (arr, cols = 3) => `<div class="grid cols-${cols}">${(arr || []).map(T.color).join('')}</div>`,
    /* dupla principal + sobretom, clicável */
    pair(name, c1, c2, note) {
      const b = (h) => `<button class="swcopy" type="button" data-copy="${h}" style="background:${h}; color:${fg(h)}">${h}</button>`;
      return `
      <div class="box flush" style="display:flex; flex-direction:column">
        <div style="display:flex; height:86px">${b(c1)}${c2 ? b(c2) : ''}</div>
        <div style="padding:12px 16px"><div class="lbl" style="margin:0">${name}</div>${note ? T.hint(note) : ''}</div>
      </div>`;
    },

    /* ---- certo / errado ---- */
    dd: (ok, title, inner = '') =>
      `<div class="dd ${ok ? 'ok' : 'no'}"><div class="hd"><span class="badge">${ok ? '✓' : '✕'}</span> <span class="dd-t">${title}</span></div>${inner}</div>`,
    beforeAfter(before, after, labelB = 'Evite', labelA) {
      labelA = labelA || `${B().name} diz`;
      return `<div class="grid cols-2" style="align-items:stretch">
        ${T.dd(true, labelA, `<p class="quote">"${after}"</p>`)}
        ${T.dd(false, labelB, `<p class="quote">"${before}"</p>`)}
      </div>`;
    },

    /* ---- capa e slogan ---- */
    hero() {
      const b = B();
      return `
      <div class="hero">
        ${b.logos && b.logos.simbolo ? `<div class="hero-mark"><img src="${b.logos.simbolo}" alt=""></div>` : ''}
        <h2 class="hero-line">${emph(b.slogan, 'em')}</h2>
        <p class="hero-intro">${b.manualTitle || 'Manual da marca'} <b>${b.name}</b>. ${b.audience || ''}</p>
        <div class="hero-cards" data-hero-cards></div>
        ${b.meta && b.meta.length ? `<div class="hero-meta">${b.meta.map((m) => `<span class="chip">${m}</span>`).join('')}</div>` : ''}
      </div>`;
    },
    sloganBanner(opts = {}) {
      const b = B();
      return T.banner(b.slogan, Object.assign({ bg: b.images && b.images.sloganBg }, opts));
    },
    /* quadro de destaque: text com *palavra* em destaque · opts = { label, info, bg (imagem) } */
    banner(text, opts = {}) {
      const bg = opts.bg ? ` style="background-image:linear-gradient(rgba(10,10,12,.72),rgba(10,10,12,.72)),url('${opts.bg}')"` : '';
      const lbl = opts.label ? `<div class="sb-lbl">${opts.label}${opts.info ? T.info(opts.info) : ''}</div>` : '';
      if (opts.ed) return `<div class="slogan-banner ed"><div class="sb-inner">${lbl}<div class="sb-txt">${emph(text, 'b')}</div></div></div>`;
      return `<div class="slogan-banner"${bg}><div class="sb-inner">${lbl}<div class="sb-txt">${emph(text, 'b')}</div></div></div>`;
    },
    /* ---- layout editorial: texto corrido fora de box (boxes ficam para exemplos, dados e destaques) ---- */
    ed: (html) => `<div class="box ed flow">${html}</div>`,
    display: (t) => `<p class="copytext ed-display">${t}</p>`,
    /* título de item editorial com ✓ (é) ou ✕ (não é) */
    edH: (ok, t) => `<div class="ed-h ${ok ? 'ok' : 'no'}"><span class="badge">${ok ? '✓' : '✕'}</span><span>${t}</span></div>`,
    /* lista em sanfona (um aberto por vez): items = [[título, html], ...] */
    acc: (name, items, open = 0) => `<div class="acc-list">${items.map(([t, html], i) => `<details class="acc" name="${name}"${i === open ? ' open' : ''}>
        <summary><span class="acc-n">${String(i + 1).padStart(2, '0')}</span><span class="acc-t">${t}</span><span class="acc-ic" aria-hidden="true">+</span></summary>
        <div class="acc-body flow">${html}</div>
      </details>`).join('')}</div>`,

    /* ---- símbolo recolorível (usado na assinatura padrão) ---- */
    symbol(color) {
      const l = B().logos || {};
      if (l.simboloSvg) return `<span class="sym" style="color:${color}">${l.simboloSvg}</span>`;
      const m = l.simbolo || '';
      return `<span class="sym mask" style="background:${color}; -webkit-mask-image:url('${m}'); mask-image:url('${m}')"></span>`;
    },
    /* assinatura padrão de newsletter sem marca própria: símbolo + nome */
    newsletterSig: (color, name) => `<div class="box nl-sig">${T.symbol(color)}<span class="nm">${name}</span></div>`,
  };
  /* hash da senha do modo edição (ver brand.admin) */
  T.adminHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
  window.T = T;

  /* ================= TRATAMENTO DE FOTOS (Uso de imagens) =================
     Filtro { pb, saturacao, contraste, brilho, temperatura (−100..100; pb 0..100), gradiente: ['#hex', '#hex'(, '#hex')], intensidade (0..100) }
     Tudo no navegador (canvas): a foto do visitante não sai do computador dele. */
  const FX = {
    keys: [['brilho', 'Brilho', -100, 100], ['contraste', 'Contraste', -100, 100], ['saturacao', 'Saturação', -100, 100], ['temperatura', 'Temperatura', -100, 100], ['pb', 'Preto e branco', 0, 100]],
    has: (f) => !!f && (['brilho', 'contraste', 'saturacao', 'temperatura', 'pb'].some((k) => +f[k]) || (Array.isArray(f.gradiente) && f.gradiente.length >= 2 && (f.intensidade === undefined || +f.intensidade > 0))),
    rgb: (h) => { h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; },
    /* aplica o filtro num ImageData (in place) */
    apply(img, f) {
      const d = img.data, n = d.length;
      const br = (+f.brilho || 0) * 1.28, c = (+f.contraste || 0) * 2.55, cf = (259 * (c + 255)) / (255 * (259 - c));
      const sat = 1 + (+f.saturacao || 0) / 100, temp = (+f.temperatura || 0) * 0.5, pb = Math.max(0, Math.min(1, (+f.pb || 0) / 100));
      const stops = Array.isArray(f.gradiente) && f.gradiente.length >= 2 ? f.gradiente.map(FX.rgb) : null;
      const gi = stops ? Math.max(0, Math.min(1, (f.intensidade === undefined ? 100 : +f.intensidade) / 100)) : 0;
      const cl = (x) => (x < 0 ? 0 : x > 255 ? 255 : x);
      for (let i = 0; i < n; i += 4) {
        let r = d[i] + br, g = d[i + 1] + br, b = d[i + 2] + br;
        if (c) { r = (r - 128) * cf + 128; g = (g - 128) * cf + 128; b = (b - 128) * cf + 128; }
        let l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (sat !== 1) { r = l + (r - l) * sat; g = l + (g - l) * sat; b = l + (b - l) * sat; }
        if (temp) { r += temp; b -= temp; }
        if (pb) { l = 0.2126 * r + 0.7152 * g + 0.0722 * b; r += (l - r) * pb; g += (l - g) * pb; b += (l - b) * pb; }
        if (gi) {
          l = cl(0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
          const seg = l * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(seg)), t = seg - k, A = stops[k], Bc = stops[k + 1];
          r += (A[0] + (Bc[0] - A[0]) * t - r) * gi; g += (A[1] + (Bc[1] - A[1]) * t - g) * gi; b += (A[2] + (Bc[2] - A[2]) * t - b) * gi;
        }
        d[i] = cl(r); d[i + 1] = cl(g); d[i + 2] = cl(b);
      }
      return img;
    },
    /* desenha a imagem num canvas (lado maior até max) e aplica o filtro */
    render(src, f, max) {
      const w0 = src.naturalWidth || src.width, h0 = src.naturalHeight || src.height, k = Math.min(1, (max || 1600) / Math.max(w0, h0));
      const cv = document.createElement('canvas'); cv.width = Math.round(w0 * k); cv.height = Math.round(h0 * k);
      const ctx = cv.getContext('2d'); ctx.drawImage(src, 0, 0, cv.width, cv.height);
      if (FX.has(f)) ctx.putImageData(FX.apply(ctx.getImageData(0, 0, cv.width, cv.height), f), 0, 0);
      return cv;
    },
    /* filtro de um exemplo: ajuste do modo edição (overrides.filtros[key]) ou brand.js */
    of(fig) { const k = fig.dataset.fxkey, o = ((window.__FXD || window.OVERRIDES || {}).filtros || {})[k]; if (o) return o; try { return JSON.parse(fig.dataset.fx || 'null'); } catch (e) { return null; } },
    /* prévia do exemplo: guarda a original e mostra a tratada */
    init(img) {
      const fig = img.closest('[data-fxkey]'); if (!fig || img.dataset.fxBusy) return;
      if (!img.dataset.fxOrig) img.dataset.fxOrig = img.getAttribute('src');
      const f = FX.of(fig), seg = fig.querySelector('.im-fxbar');
      if (seg) seg.hidden = !FX.has(f);
      if (!FX.has(f)) { if (img.getAttribute('src') !== img.dataset.fxOrig) { img.dataset.fxBusy = 1; img.src = img.dataset.fxOrig; } return; }
      const o = new Image(); o.onload = () => {
        try { const url = FX.render(o, f, 1600).toDataURL('image/jpeg', 0.9); img.dataset.fxBusy = 1; img.dataset.fxOut = url; if (!fig.classList.contains('fx-off')) img.src = url; } catch (e) { /* imagem de outro domínio: sem prévia */ }
      };
      o.src = img.dataset.fxOrig;
    },
    loaded(img) { if (img.dataset.fxBusy) { delete img.dataset.fxBusy; return; } FX.init(img); },
    refresh(fig) { const img = fig.querySelector('.im-pic img'); if (img) { delete img.dataset.fxBusy; FX.init(img); } },
    /* ferramenta: o visitante sobe uma foto, vê com/sem tratamento e baixa */
    tool(fig) {
      const f = FX.of(fig), name = ((fig.querySelector('.lbl') || {}).textContent || '').trim();
      const box = document.createElement('div'); box.className = 'fx-tool';
      box.innerHTML = `<div class="fx-card">
        <button type="button" class="fx-x" aria-label="Fechar">✕</button>
        <div class="lbl" style="margin-bottom:14px">Aplicar tratamento${name ? ` · ${name}` : ''}</div>
        <label class="fx-drop"><input type="file" accept="image/*" hidden><span>Clique para escolher ou arraste uma foto aqui</span></label>
        <div class="fx-out" hidden>
          <div class="seg fx-seg"><button type="button" class="on" data-v="on">Com tratamento</button><button type="button" data-v="off">Sem tratamento</button></div>
          <img alt="prévia">
          <div class="fx-btns"><button type="button" class="btn" data-dl="jpg">↓ Baixar JPG</button><button type="button" class="btn" data-dl="png">↓ Baixar PNG</button><button type="button" class="btn" data-dl="webp">↓ Baixar WebP</button><button type="button" class="btn ghost" data-new>Outra foto</button></div>
        </div>
        <p class="fx-err" hidden></p>
      </div>`;
      document.body.appendChild(box); document.body.style.overflow = 'hidden';
      let src = null, file = null, prevOn = '', prevOff = '';
      const out = box.querySelector('.fx-out'), pv = out.querySelector('img'), err = box.querySelector('.fx-err'), drop = box.querySelector('.fx-drop'), inp = drop.querySelector('input');
      const close = () => { box.remove(); document.body.style.overflow = ''; };
      const load = (fl) => {
        if (!fl) return; file = fl; err.hidden = true;
        const url = URL.createObjectURL(fl), im = new Image();
        im.onload = () => { src = im; prevOff = FX.render(im, null, 1600).toDataURL('image/jpeg', 0.9); prevOn = FX.render(im, f, 1600).toDataURL('image/jpeg', 0.9); pv.src = prevOn; out.hidden = false; drop.hidden = true; box.querySelectorAll('.fx-seg button').forEach((b) => b.classList.toggle('on', b.dataset.v === 'on')); };
        im.onerror = () => { err.textContent = 'Não consegui abrir essa imagem. Use JPG, PNG ou WebP (fotos HEIC do iPhone só abrem no Safari).'; err.hidden = false; };
        im.src = url;
      };
      inp.addEventListener('change', () => load(inp.files[0]));
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
      drop.addEventListener('dragleave', () => drop.classList.remove('over'));
      drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); load(e.dataTransfer.files[0]); });
      box.addEventListener('click', (e) => {
        if (e.target === box || e.target.closest('.fx-x')) return close();
        const s = e.target.closest('.fx-seg button'); if (s) { box.querySelectorAll('.fx-seg button').forEach((b) => b.classList.toggle('on', b === s)); pv.src = s.dataset.v === 'on' ? prevOn : prevOff; }
        if (e.target.closest('[data-new]')) { out.hidden = true; drop.hidden = false; inp.value = ''; }
        const dl = e.target.closest('[data-dl]');
        if (dl && src) {
          dl.disabled = true; const t = dl.textContent; dl.textContent = 'Processando…';
          setTimeout(() => {
            const cv = FX.render(src, f, 6000), fmt = dl.dataset.dl, png = fmt === 'png';
            cv.toBlob((bl) => {
              const a = document.createElement('a'); a.href = URL.createObjectURL(bl);
              /* navegador sem WebP no canvas (ex.: Safari) devolve PNG: o nome segue o formato real */
              a.download = String(file.name || 'foto').replace(/\.[^.]+$/, '') + '-tratada.' + ({ 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg' }[bl.type] || fmt);
              document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
              dl.disabled = false; dl.textContent = t;
            }, png ? 'image/png' : fmt === 'webp' ? 'image/webp' : 'image/jpeg', 0.92);
          }, 30);
        }
      });
      document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    },
  };
  T.fx = FX;
  document.addEventListener('click', (e) => {
    const sw = e.target.closest('.im-fxbar [data-fxv]');
    if (sw) {
      const fig = sw.closest('[data-fxkey]'), img = fig.querySelector('.im-pic img'), off = sw.dataset.fxv === 'off';
      fig.classList.toggle('fx-off', off); sw.parentElement.querySelectorAll('[data-fxv]').forEach((b) => b.classList.toggle('on', b === sw));
      if (img) { img.dataset.fxBusy = 1; img.src = off ? img.dataset.fxOrig : (img.dataset.fxOut || img.dataset.fxOrig); }
    }
    const tl = e.target.closest('[data-fx-tool]'); if (tl) FX.tool(tl.closest('[data-fxkey]'));
  });


  /* ============================================================
     SUB-MARCAS · renderizador por nível do portfólio
     level: { n, eyebrow, title, desc, kind: 'mae' | 'endossada', rules: [{ title, text }], grid, items: [] }
     item:  { name, hasOwn, note, color, palette, signatures: [{ group, label, src, bg }], images: [[src, legenda]] }
       hasOwn:false → sem assinatura própria: mostra o diferencial (item.diferencial) e o nome em texto.
     ============================================================ */
  const ownBadge = (has) => T.tag(has ? 'assinatura própria' : 'sem assinatura própria', !has);
  const phArt = (label, dark) => `<span class="imgph" style="min-height:110px; width:100%; background:transparent; border-color:${dark ? 'rgba(255,255,255,.35)' : 'var(--line-2)'}"><span class="tag">assinatura · ${label}</span></span>`;
  const sigSlot = (s) => {
    const bg = s.bg || 'var(--paper-2)';
    const dark = s.bg && window.isDark(s.bg);
    const art = s.src ? `<img src="${s.src}" alt="${s.label}" onerror="this.outerHTML=window.SUB.ph('${s.label}', ${!!dark})">` : phArt(s.label, dark);
    return `<div class="box sig-slot"><div class="sig-art" style="background:${bg}">${art}</div><div class="hint" style="margin:0">${s.label}</div></div>`;
  };
  const palette = (p) => `<div class="grid cols-3">${p.map((c) => Array.isArray(c) ? T.swatch(...c) : T.color(c)).join('')}</div>`;
  const pics = (imgs) => `<div class="grid cols-2">${imgs.map(([src, alt]) => T.pic(src, alt, 260)).join('')}</div>`;
  const nameplate = (it) => `<div class="lvl-name" style="--c:${it.color || 'var(--accent)'}">${it.name}</div>`;
  const sigGroups = (sigs) => {
    const groups = [];
    sigs.forEach((s) => { const g = groups.find((x) => x.k === (s.group || '')); g ? g.list.push(s) : groups.push({ k: s.group || '', list: [s] }); });
    return groups.map((g) => `<div class="flow">${g.k ? T.lbl(g.k) : ''}<div class="grid cols-2">${g.list.map(sigSlot).join('')}</div></div>`).join('');
  };
  /* hierarquia de cores: [{ hex | gradient, label, note }] — fatias empilhadas, HEX com copiar */
  const hierarchy = (arr) => `<div class="lvl-hier">${arr.map((c, i) => {
    const bg = c.gradient || c.hex;
    const ink = c.hex ? fg(c.hex) : '#fff';
    const val = c.hex || c.label || 'gradiente';
    return `<div class="lvl-hier-row"><button type="button" class="lvl-hier-sw" style="background:${bg}; color:${ink}; " ${c.hex ? `data-copy="${c.hex}" title="Copiar ${c.hex}"` : ''}>${c.label ? c.label + (c.hex ? ' · ' : '') : ''}${c.hex || ''}</button>${c.note ? `<div class="hint lvl-hier-note">${c.note}</div>` : ''}</div>`;
  }).join('')}</div>`;
  /* exemplos certo/errado: [{ ok, src, cap }] */
  const dos = (arr) => `<div class="grid cols-2">${arr.map((d) => `<figure class="dd ${d.ok ? 'ok' : 'no'} flow" style="margin:0; padding:14px">
    <div class="hd" style="margin:0; font-size:15px"><span class="badge" style="width:20px; height:20px; font-size:11px">${d.ok ? '✓' : '✕'}</span> <span class="dd-t">${d.ok ? 'Correto' : 'Evite'}</span></div>
    ${T.pic(d.src, d.ok ? 'exemplo correto' : 'exemplo indevido', 90)}${d.cap ? `<figcaption class="hint" style="margin:0">${d.cap}</figcaption>` : ''}
  </figure>`).join('')}</div>`;
  const itemBox = (it) => `
    <div class="box flow lvl-item">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap">
        <div style="display:flex; align-items:center; gap:10px">${it.color ? `<span class="lvl-dot" style="background:${it.color}"></span>` : ''}<div class="lbl" style="margin:0">${it.name}</div></div>
        ${ownBadge(it.hasOwn)}
      </div>
      ${it.note ? T.body(it.note) : ''}
      ${it.hasOwn && it.signatures && it.signatures.length ? sigGroups(it.signatures) : ''}
      ${!it.hasOwn ? `<div class="flow">${T.lbl('O que diferencia')}${T.hint(it.diferencial || '[preencher: nome, ícone, cor ou conjunto de cores]')}${it.pattern ? '' : nameplate(it)}</div>` : ''}
      ${it.pattern ? `<div class="flow">${T.lbl('Padrão de assinatura')}${T.pic(it.pattern, 'padrão de assinatura · ' + it.name, 120)}</div>` : ''}
      ${it.hierarchy || it.rules ? `<div class="grid cols-2">
        ${it.hierarchy ? `<div class="flow">${T.lbl(it.hierarchyTitle || 'Hierarquia de cores')}${hierarchy(it.hierarchy)}</div>` : ''}
        ${it.rules ? `<div class="flow">${T.lbl('Regras de aplicação')}<ul class="lvl-rules">${it.rules.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : ''}
      </div>` : ''}
      ${it.dos && it.dos.length ? `<div class="flow">${T.lbl('Nome da iniciativa')}${dos(it.dos)}</div>` : ''}
      ${it.palette && it.palette.length ? `<div class="flow">${T.lbl('Paleta de cores')}${palette(it.palette)}</div>` : ''}
      ${it.editions && it.editions.length ? `<div class="flow">${T.lbl('Edições')}<div class="grid cols-4">${it.editions.map(([src, alt]) => T.pic(src, alt, 220)).join('')}</div>${it.editionsNote ? T.hint(it.editionsNote) : ''}</div>` : ''}
      ${it.images && it.images.length ? `<div class="flow">${T.lbl('Aplicações')}${pics(it.images)}</div>` : ''}
    </div>`;
  window.SUB = {
    ph: phArt,
    hero(lv, art) {
      return `<div class="lvl-hero">
        <div class="lvl-txt flow">
          <div class="lvl-eyebrow">${lv.eyebrow}</div>
          <div class="lvl-title">${lv.title}</div>
          ${(Array.isArray(lv.desc) ? lv.desc : [lv.desc]).map(T.body).join('')}
        </div>
        <div class="lvl-art">${art}</div>
      </div>`;
    },
    rules(lv) {
      if (!(lv.rules && lv.rules.length) && !lv.grid) return '';
      return `<div class="grid cols-2">
        <div class="box flow">${(lv.rules || []).map((r) => `<div class="flow">${T.lbl(r.title)}${T.body(r.text)}</div>`).join('')}</div>
        ${lv.grid ? `<div class="box flow">${T.lbl('Grid e variações')}${T.pic(lv.grid, 'grid · ' + lv.title, 260)}${lv.gridNote ? T.hint(lv.gridNote) : ''}</div>` : ''}
      </div>`;
    },
    render(lv) {
      const items = lv.groups ? lv.groups.flatMap((g) => g.items || []) : (lv.items || []);
      const art = items.length
        ? `<div class="lvl-stack">${items.map((it) => it.hasOwn && it.signatures && it.signatures[0] ? `<div class="lvl-stack-i">${it.signatures[0].src ? `<img src="${it.signatures[0].src}" alt="${it.name}" onerror="this.outerHTML=window.SUB.ph('${it.name}', false)">` : phArt(it.name)}</div>` : nameplate(it)).join('')}</div>`
        : '';
      return `<div class="flow">
        ${this.hero(lv, art)}
        ${this.rules(lv)}
        ${lv.groups ? lv.groups.map((g) => `<div class="flow lvl-group">
          <div class="lvl-ghead" style="--c:${g.color || 'var(--accent)'}"><div class="lvl-title" style="font-size:30px">${g.title}</div>${g.eyebrow ? `<div class="lvl-eyebrow" style="color:var(--c)">${g.eyebrow}</div>` : ''}${(Array.isArray(g.desc) ? g.desc : [g.desc || '']).map(T.body).join('')}</div>
          ${(g.items || []).length ? g.items.map(itemBox).join('') : '<div class="box"><div class="hint empty-cat">Não há sub-marca deste tipo.</div></div>'}
        </div>`).join('') : (items.length ? items.map(itemBox).join('') : '<div class="box"><div class="hint empty-cat">Não há sub-marca deste tipo.</div></div>')}
      </div>`;
    },
  };
})();
