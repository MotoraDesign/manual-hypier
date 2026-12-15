/* ============================================================
   MOTOR · admin (não editar por marca)
   Modo de edição para a agência: textos, imagens, remover e adicionar blocos.
   - Alterações ficam num RASCUNHO no navegador até "Publicar".
   - Publicar grava content/overrides.js (+ imagens novas em assets/uploads/)
     direto no GitHub, usando um token pessoal salvo só neste navegador.
   - A senha (brand.admin.passwordHash) só esconde os controles; quem protege
     de verdade é o token do GitHub.
   Config em content/brand.js → admin.
   ============================================================ */
(function () {
  const B = window.BRAND || {}, CFG = B.admin || {};
  const PUB = Object.assign({ texts: {}, titles: {}, subs: {}, images: {}, removed: [], added: {}, dtrees: {}, positions: {}, colors: {}, modulesOff: [], frames: {}, sort: {}, sigbg: {}, boxbg: {}, dd: {}, alignoff: {}, reduce: {}, fflayouts: null, ffcombos: null, ffmatrix: null, caps: {}, ap: {}, aphl: null, filtros: {}, gridcfg: null }, window.OVERRIDES || {});
  const KEY = 'manual-admin:' + (B.name || 'marca');
  const TEXT_SEL = '.copytext, .lbl, .acc-t, .ed-h > span:not(.badge), .dd-t, .hint, .quote, .sb-txt, li, .lvl-title, .lvl-eyebrow, figcaption, .hc-tt, .hc-sb, .hero-line, .hero-intro, .dt-q, h2, h3, .chip, .part-tag, .sb-lbl, .am-lbl, .nt-row > span, .nt-group, .nt-head > span, .ap-fl, .ap-note, .lvl-name, .ff-num';
  const BLOCK_SEL = '.box, figure, .slogan-banner';
  const $ = (s, r = document) => r.querySelector(s);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const fnv = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
  const ICON_FILL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/></svg>';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const store = {
    get draft() { try { return JSON.parse(localStorage.getItem(KEY + ':draft')); } catch (e) { return null; } },
    set draft(v) { v ? localStorage.setItem(KEY + ':draft', JSON.stringify(v)) : localStorage.removeItem(KEY + ':draft'); },
    get hist() { try { return JSON.parse(localStorage.getItem(KEY + ':hist')) || []; } catch (e) { return []; } },
    set hist(v) { localStorage.setItem(KEY + ':hist', JSON.stringify(v.slice(-40))); },
    /* token compartilhado com o Painel de manuais (mesmo endereço no GitHub Pages): 'motora-gh' */
    get gh() {
      let own = {}, shared = {};
      try { own = JSON.parse(localStorage.getItem(KEY + ':gh')) || {}; } catch (e) {}
      try { shared = JSON.parse(localStorage.getItem('motora-gh')) || {}; } catch (e) {}
      return Object.assign({ repo: CFG.repo || '', branch: CFG.branch || 'main', path: CFG.path || '' }, own, { token: own.token || shared.token || '' });
    },
    set gh(v) { localStorage.setItem(KEY + ':gh', JSON.stringify(v)); },
    get on() { return sessionStorage.getItem(KEY + ':on') === '1'; },
    set on(v) { v ? sessionStorage.setItem(KEY + ':on', '1') : sessionStorage.removeItem(KEY + ':on'); },
  };
  /* entrada vinda do Painel de manuais: ?admin=1 + sessão do painel válida (12 h) */
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('admin') === '1') {
      const ses = +localStorage.getItem('motora-painel-session') || 0;
      if (Date.now() - ses < 12 * 3600 * 1000) store.on = true;
      q.delete('admin'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    }
  } catch (e) {}
  const isAdmin = store.on;
  let D = isAdmin ? (store.draft || clone(PUB)) : PUB;
  D.dtrees = D.dtrees || {}; D.positions = D.positions || {}; D.colors = D.colors || {}; D.modulesOff = D.modulesOff || []; D.frames = D.frames || {}; D.sort = D.sort || {}; D.sigbg = D.sigbg || {}; window.SIGBG = D.sigbg; D.boxbg = D.boxbg || {}; D.dd = D.dd || {}; D.alignoff = D.alignoff || {}; D.reduce = D.reduce || {};
  if (window.MODULES) window.MODULES.set(D.modulesOff);

  /* ---------- chaves estáveis por ordem no DOM de cada painel ---------- */
  function index() {
    document.querySelectorAll('#panels > .panel').forEach((p) => {
      const sid = p.dataset.id;
      let t = 0, b = 0;
      p.querySelectorAll(TEXT_SEL).forEach((el) => {
        if (el.closest('.info, .adm-added, .adm-dte, button.tcopy, [data-repo] form, [data-noedit]') || el.parentElement.closest(TEXT_SEL)) return;
        el.dataset.kt = `${sid}|t|${t++}`;
      });
      p.querySelectorAll(BLOCK_SEL).forEach((el) => { if (!el.closest('.adm-added')) el.dataset.kb = `${sid}|b|${b++}`; });
      p.querySelectorAll('img').forEach((img) => { if (!img.dataset.orig) img.dataset.orig = img.getAttribute('src') || ''; });
      let q = 0; p.querySelectorAll('.dd').forEach((el) => { if (!el.closest('.adm-added')) el.dataset.ddkey = `${sid}|${el.dataset.ddk || 'dd|' + q++}`; });
    });
    /* grades reordenáveis identificadas com TODOS os itens originais, antes de remover blocos:
       assim a ordem salva continua valendo depois que um item da grade é removido */
    autoSortTag();
  }

  /* ---------- aplica overrides (todos os visitantes) ---------- */
  /* bloco duplicado: cópia do HTML de um bloco do manual (mesmo estilo), com textos editáveis e imagens trocáveis */
  function cloneHTML(k, html) {
    const t = document.createElement('div'); t.innerHTML = html; let i = 0;
    t.querySelectorAll(TEXT_SEL).forEach((el) => { if (el.parentElement.closest(TEXT_SEL)) return; el.dataset.kt = `${k}|c${i++}`; });
    return `<div class="adm-clone flow" data-added="${k}">${t.innerHTML}</div>`;
  }
  function cleanClone(node) {
    const c = node.cloneNode(true);
    c.querySelectorAll('.adm-float, .adm-tools, .adm-addimg').forEach((x) => x.remove());
    [c, ...c.querySelectorAll('*')].forEach((x) => { ['data-kb', 'data-kt', 'data-before', 'contenteditable', 'data-sort', 'data-sitem', 'draggable', 'data-orig', 'data-bg0'].forEach((a) => x.removeAttribute(a)); x.classList && x.classList.remove('adm-dragging', 'adm-drop'); });
    return c;
  }
  const outerBlock = (el) => { const p = el.closest('.panel'); let t = el.closest('.dd, .box'); while (t && t.parentElement && t.parentElement.closest('.dd, .box') && t.parentElement.closest('.panel') === p) t = t.parentElement.closest('.dd, .box'); return t; };
  const anchorKey = (blk) => blk.dataset.kb || ((blk.querySelector('[data-kt]') || {}).dataset || {}).kt && 'kt:' + blk.querySelector('[data-kt]').dataset.kt || '';
  const findAnchor = (p, key) => { if (!key) return null; if (key.startsWith('kt:')) { const t = p.querySelector(`[data-kt="${key.slice(3)}"]`); return t && outerBlock(t); } return p.querySelector(`[data-kb="${key}"]`); };
  function addedHTML(sid, it) {
    const k = `add|${sid}|${it.id}`;
    if (it.type === 'clone') return cloneHTML(k, it.html || '');
    if (it.type === 'image') return `<div class="box flush" data-added="${k}"><img src="${esc(it.src)}" alt="" data-orig="${k}" style="width:100%; display:block${it.ratio ? `; aspect-ratio:${it.ratio}; object-fit:cover; object-position:${it.pos || '50% 50%'}` : ''}"></div>`;
    /* bloco de texto com hierarquia: título (lbl), destaque (lead) e texto. Campos vazios não aparecem para o visitante. */
    const f = (name, tag, cls, ph) => (isAdmin || it[name]) ? `<${tag} class="${cls}" data-kt="${k}|${name}" data-ph="${ph}">${it[name] || ''}</${tag}>` : '';
    const imgs = it.imgs || [];
    const gal = imgs.length ? `<div class="grid cols-2" data-addimgs="${k}">${imgs.map((src, i) => `<div class="box fitbox" style="aspect-ratio:16/9" data-addimg="${i}"><img src="${esc(src)}" alt=""></div>`).join('')}</div>` : '';
    const more = isAdmin ? `<button type="button" class="adm-addimg" data-addimg-btn="${k}">+ Imagem neste bloco</button>` : '';
    return `<div class="box flow" data-added="${k}">${f('label', 'div', 'lbl', 'Título (opcional)')}${f('lead', 'p', 'copytext lead', 'Destaque (opcional)')}<p class="copytext" data-kt="${k}" data-ph="Texto">${it.html || ''}</p>${gal}${more}</div>`;
  }
  /* ---------- ordem das imagens (arrastar no modo edição) ----------
     D.sort['<página>|<grupo>'] = [[itens do 1º bloco], [itens do 2º bloco]…]; item = data-sitem (arquivo original) */
  const sortGroups = (p) => { const g = {}; p.querySelectorAll('[data-sort]').forEach((c) => (g[c.dataset.sort] = g[c.dataset.sort] || []).push(c)); return g; };
  /* fundo do quadro das imagens de Expressão visual. Chave: página + arquivo original. Sem escolha = fundo original do quadro */
  const boxKey = (img) => `${img.closest('.panel').dataset.id}|${img.dataset.orig}`;
  const visPage = (id) => (window.VIS_SECTIONS || []).some((s) => s.id === id && s.part === 'vis');
  const bgBox = (img) => img.closest('.fitbox, .docmock, .box');
  function paintBox(img, val) {
    const box = bgBox(img); if (!box) return;
    if (box.dataset.bg0 == null) box.dataset.bg0 = box.style.background || '';
    const bg = val !== undefined ? val : D.boxbg[boxKey(img)];
    box.style.background = bg || box.dataset.bg0;
    box.classList.toggle('dark', !!(bg && window.isDark && window.isDark(bg)));
  }
  function boxBgEditor(img) {
    const box = bgBox(img); if (!box) return;
    const k = boxKey(img), def = box.classList.contains('fitbox') || box.classList.contains('docmock') || box.classList.contains('alignmock') ? '#FFFFFF' : '';
    /* mesma imagem na mesma página (ex.: os 3 quadros de alinhamento de uma assinatura) muda junto */
    const all = (v) => [...img.closest('.panel').querySelectorAll('img[data-orig]')].filter((x) => boxKey(x) === k).forEach((x) => paintBox(x, v));
    const hex = (c) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); return m ? '#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase() : '#FFFFFF'; };
    const cur = D.boxbg[k] || def || hex(getComputedStyle(box).backgroundColor);
    const m = modal(`<h3>Cor de fundo</h3><p class="hint">Só a prévia no manual; o arquivo não muda.</p>
      <div class="adm-sigbg"><input type="color" value="${cur}"> <span data-hex>${cur}</span></div>
      <div class="adm-row"><button type="button" data-reset>Voltar ao padrão</button><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Aplicar</button></div>`);
    const inp = m.querySelector('input'); let v = cur;
    inp.addEventListener('input', () => { v = inp.value.toUpperCase(); m.querySelector('[data-hex]').textContent = v; all(v); });
    m.addEventListener('click', (e) => { if (e.target === m || e.target.dataset.close != null) all(); });
    m.querySelector('[data-reset]').addEventListener('click', () => { commit((d) => { delete d.boxbg[k]; }); all(); m.remove(); });
    m.querySelector('[data-save]').addEventListener('click', () => { commit((d) => { if (def && v === def) delete d.boxbg[k]; else d.boxbg[k] = v; }); all(); m.remove(); });
  }
  function autoSortTag() {
    const h = (t) => { let x = 5381; for (let i = 0; i < t.length; i++) x = ((x << 5) + x + t.charCodeAt(i)) | 0; return (x >>> 0).toString(36); };
    document.querySelectorAll('#panels > .panel .grid:not([data-sort]):not([data-addimgs])').forEach((g) => {
      if (g.closest('[data-sig-page], [data-added]')) return;
      const kids = [...g.children]; if (kids.length < 2) return;
      const ids = kids.map((c) => { const im = c.matches('img') ? c : c.querySelector('img[data-orig]'); return im && !c.querySelector('.copytext, .lbl') ? im.dataset.orig : null; });
      if (ids.some((x) => !x)) return;
      g.dataset.sort = 'g' + h(ids.slice().sort().join('|'));
      kids.forEach((c, i) => { c.dataset.sitem = ids[i]; });
    });
  }
  function setDD(el, ok) {
    el.classList.toggle('ok', ok); el.classList.toggle('no', !ok);
    const b = el.querySelector(':scope > .hd .badge'); if (b) b.textContent = ok ? '✓' : '✕';
  }
  function applySort() {
    autoSortTag();
    document.querySelectorAll('#panels > .panel').forEach((p) => {
      /* itens de toda a página: uma imagem pode ter sido levada para outra grade */
      const all = {}; p.querySelectorAll('[data-sort] > [data-sitem]').forEach((it) => { all[it.dataset.sitem] = it; });
      Object.entries(sortGroups(p)).forEach(([grp, conts]) => {
        const saved = D.sort[`${p.dataset.id}|${grp}`]; if (!saved) return;
        saved.forEach((list, i) => { const c = conts[i]; if (c) list.forEach((k) => { if (all[k]) c.appendChild(all[k]); }); });
      });
    });
  }
  function saveSort(p) {
    const groups = sortGroups(p);
    commit((d) => { Object.entries(groups).forEach(([grp, conts]) => { d.sort[`${p.dataset.id}|${grp}`] = conts.map((c) => [...c.querySelectorAll(':scope > [data-sitem]')].map((it) => it.dataset.sitem)); }); });
  }
  /* figura e fundo: faixas de cores por layout (D.fflayouts = lista inteira; null = brand.js) */
  function ffPaint() {
    document.querySelectorAll('[data-ff-wrap]').forEach((w) => {
      w.innerHTML = T.ffBlock(T.ffLayouts(D.fflayouts || null), T.ffPalette()) + (isAdmin ? '<div><button type="button" class="btn adm-ffadd" data-ff-add>+ Amostra</button></div>' : '');
      /* modo edição: "Editar amostra" em cima de cada faixa (o balde em cada cor continua trocando a cor no manual inteiro) */
      if (isAdmin) w.querySelectorAll('[data-ff-list] > .ff-strip').forEach((s, i) => {
        const it = document.createElement('div'); it.className = 'adm-ffitem';
        it.innerHTML = `<div class="adm-ffbtns"><button type="button" class="btn" data-ff-edit="${i}">Editar amostra</button><button type="button" class="btn" data-ff-del="layouts|${i}">Remover amostra</button><span class="adm-ffgrip" title="Arraste para reordenar">⠿</span></div>`;
        it.draggable = true; it.dataset.ffi = i; s.replaceWith(it); it.appendChild(s);
      });
    });
    /* combinações possíveis: cada faixa pode ter as figuras escolhidas à mão */
    document.querySelectorAll('[data-ff-matrix]').forEach((w) => {
      w.innerHTML = T.contrastMatrix(T.ffPalette(), (B.colors || {}).figuraFundo || {}, D.ffmatrix || undefined);
      if (isAdmin) w.querySelectorAll('.ff-row[data-ff-bg]').forEach((row) => row.insertAdjacentHTML('beforeend', `<button type="button" class="btn adm-ffrowedit" data-ffm-edit="${row.dataset.ffBg}" style="color:inherit">Editar cores</button>`));
    });
    /* exemplos de impacto / manchas densas */
    document.querySelectorAll('[data-ff-combos]').forEach((g) => {
      const kind = g.dataset.ffCombos;
      const list = T.ffCombos(kind, (D.ffcombos || {})[kind]);
      g.innerHTML = list.map((c) => T.comboTile(c, undefined, kind)).join('');
      document.querySelectorAll(`[data-ff-text="${kind}"]`).forEach((t) => { t.innerHTML = T.ffComboText(kind, list); });
      if (!isAdmin) return;
      [...g.children].forEach((fig, i) => {
        const it = document.createElement('div'); it.className = 'adm-ffitem';
        it.innerHTML = `<div class="adm-ffbtns"><button type="button" class="btn" data-ffc-edit="${kind}|${i}">Editar amostra</button><button type="button" class="btn" data-ff-del="${kind}|${i}">Remover amostra</button><span class="adm-ffgrip" title="Arraste para reordenar">⠿</span></div>`;
        it.draggable = true; it.dataset.ffi = i; fig.replaceWith(it); it.appendChild(fig);
      });
      const add = document.createElement('div'); add.innerHTML = `<button type="button" class="btn adm-ffadd" data-ffc-edit="${kind}|-1">+ Amostra</button>`; g.appendChild(add);
    });
  }
  /* Aplicação da marca: combinações (D.ap = { 'BG|versão': ok/no/off }) e principais variações (D.aphl) */
  function apPaint() {
    document.querySelectorAll('[data-ap-group]').forEach((g) => {
      g.innerHTML = T.apTiles(g.dataset.apGroup, D.ap);
      const box = g.closest('.box'); if (box) box.hidden = false;
      if (isAdmin && !(g.nextElementSibling && g.nextElementSibling.matches('[data-ap-edit]'))) g.insertAdjacentHTML('afterend', `<button type="button" class="btn adm-capbtn" data-ap-edit="${g.dataset.apGroup}">Editar amostras</button>`);
    });
    document.querySelectorAll('[data-ap-hl]').forEach((w) => {
      w.innerHTML = T.apHLHtml(D.aphl || null);
      document.querySelectorAll('[data-ap-hl-text]').forEach((t) => { t.innerHTML = T.apHLText(D.aphl || null); });
      if (!isAdmin) return;
      [...w.children].forEach((f, i) => {
        const it = document.createElement('div'); it.className = 'adm-ffitem'; it.style.gridColumn = f.style.gridColumn;
        it.innerHTML = `<div class="adm-ffbtns"><button type="button" class="btn" data-aphl-edit="${i}">Editar amostra</button><button type="button" class="btn" data-ff-del="aphl|${i}">Remover amostra</button><span class="adm-ffgrip" title="Arraste para reordenar">⠿</span></div>`;
        it.draggable = true; it.dataset.ffi = i; f.replaceWith(it); it.appendChild(f);
      });
      w.insertAdjacentHTML('beforeend', '<div><button type="button" class="btn adm-ffadd" data-aphl-edit="-1">+ Amostra</button></div>');
    });
  }
  /* Grid para layouts: estrutura (D.gridcfg por cima de brand.js → grid.estrutura) */
  function grPaint(tmp) {
    window.__GRD = tmp !== undefined ? tmp : (D.gridcfg || null);
    T.grid.paint(document);
    if (isAdmin) document.querySelectorAll('[data-gr-diag]').forEach((g) => { if (!(g.nextElementSibling && g.nextElementSibling.matches('[data-gr-edit]'))) g.insertAdjacentHTML('afterend', '<button type="button" class="btn adm-capbtn" data-gr-edit>Editar grid</button>'); });
  }
  function grEditor() {
    const cur = Object.assign({}, T.grid.cfg(D.gridcfg || null));
    const opt = (k, list) => `<select data-k="${k}">${list.map(([v, l]) => `<option value="${v}"${String(cur[k]) === String(v) ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
    const FR = [[0, 'sem'], [0.25, '¼'], [0.5, '½'], [1, '1'], [1.5, '1½'], [2, '2']];
    const m = modal(`<h3>Editar grid</h3>
      <p class="hint">O manual desenha o grid de cada formato com estes números e aplica a mesma camada sobre os exemplos. Margem e calha são medidas na coluna (ou módulo) do formato quadrado e ficam iguais em todos os formatos.</p>
      <div class="adm-fx">
        <label class="adm-fxrow"><span>Tipo</span>${opt('tipo', [['colunas', 'Colunas'], ['modular', 'Modular (colunas e linhas)']])}</label>
        <label class="adm-fxrow"><span>Colunas</span><input type="number" min="1" max="24" step="1" data-k="colunas" value="${cur.colunas}"></label>
        <label class="adm-fxrow" data-mod><span>Proporção do módulo</span>${opt('modulo', [[1, 'Quadrado'], [0.75, 'Mais largo (4:3)'], [1.25, 'Mais alto (4:5)']])}</label>
        <label class="adm-fxrow"><span>Margem (em colunas)</span>${opt('margem', FR.filter(([v]) => v))}</label>
        <label class="adm-fxrow"><span>Posição da margem</span>${opt('margemDentro', [['false', 'Fora das colunas (colunas dentro da margem)'], ['true', 'Dentro das colunas (colunas de ponta a ponta)']])}</label>
        <label class="adm-fxrow"><span>Calha entre colunas</span>${opt('calha', FR)}</label>
      </div>
      <div class="adm-row"><button type="button" data-reset style="margin-right:auto">Voltar ao brand.js</button><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const sync = () => { m.querySelector('[data-mod]').hidden = cur.tipo !== 'modular'; grPaint(cur); };
    m.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; const v = e.target.value; cur[k] = k === 'tipo' ? v : k === 'margemDentro' ? v === 'true' : +v; sync(); });
    m.querySelector('[data-save]').addEventListener('click', () => { commit((d) => { d.gridcfg = Object.assign({}, cur); }); grPaint(); m.remove(); });
    m.querySelector('[data-reset]').addEventListener('click', () => { commit((d) => { d.gridcfg = null; }); grPaint(); m.remove(); });
    m.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => grPaint()));
    sync();
  }
  function apply() {
    index();
    document.querySelectorAll('[data-kt]').forEach((el) => { const v = D.texts[el.dataset.kt]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll('img[data-orig]').forEach((img) => {
      const v = D.images[img.dataset.orig];
      if (v != null) { img.setAttribute('src', v); img.style.display = ''; img.removeAttribute('onerror'); }
    });
    document.querySelectorAll('#panels > .panel img[data-orig]').forEach((img) => {
      const f = D.frames[`${img.closest('.panel').dataset.id}|${img.dataset.orig}`];
      if (img.dataset.pos0 == null) img.dataset.pos0 = img.style.objectPosition || '';
      if (f && f.pos) img.style.objectPosition = f.pos;
    });
    (D.removed || []).forEach((k) => {
      const el = document.querySelector(`[data-kb="${k}"], [data-kt="${k}"]`);
      if (el) el.remove();
    });
    document.querySelectorAll('#panels > .panel').forEach((p) => {
      const list = (D.added || {})[p.dataset.id] || [];
      let wrap = p.querySelector(':scope > .adm-added');
      if (!wrap) { wrap = document.createElement('div'); wrap.className = 'adm-added flow'; p.appendChild(wrap); }
      wrap.innerHTML = list.map((it) => addedHTML(p.dataset.id, it)).join('');
      list.forEach((it) => { if (it.type !== 'clone' || !it.after) return; const a = findAnchor(p, it.after), n = wrap.querySelector(`[data-added="add|${p.dataset.id}|${it.id}"]`); if (a && n) a.insertAdjacentElement('afterend', n); });
      if (isAdmin) addTools(p);
    });
    document.querySelectorAll('[data-dt]').forEach((box) => { const def = D.dtrees[dtKey(box)]; if (def) dtRefresh(box, def); });
    applySort();
    document.querySelectorAll('[data-reduce-page]').forEach((pg) => T.__redPaint(pg, T.reduceState(D.reduce)));
    ffPaint();
    apPaint();
    grPaint();
    /* tratamento de fotos: botão de editar o filtro em cada exemplo (modo edição) */
    window.__FXD = D;
    if (isAdmin) document.querySelectorAll('#panels [data-fxkey]').forEach((fig) => {
      if (!fig.querySelector('[data-fx-edit]')) fig.insertAdjacentHTML('beforeend', '<button type="button" class="btn adm-capbtn" data-fx-edit>Editar tratamento</button>');
      T.fx.refresh(fig);
    });
    /* legendas opcionais */
    document.querySelectorAll('#panels [data-cap]').forEach((c) => {
      const k = c.dataset.cap, t = D.caps && D.caps[k] !== undefined ? D.caps[k] : c.dataset.capDef || '';
      c.innerHTML = t; c.hidden = !t;
      if (!isAdmin) return;
      let b = c.nextElementSibling; if (!b || !b.matches('[data-cap-edit]')) { b = document.createElement('button'); b.type = 'button'; b.className = 'btn adm-capbtn'; b.dataset.capEdit = k; c.after(b); }
      b.textContent = t ? 'Editar legenda' : '+ Adicionar legenda';
    });
    document.querySelectorAll('#panels .dd[data-ddkey]').forEach((el) => { const v = D.dd[el.dataset.ddkey]; if (v) setDD(el, v === 'ok'); });
    document.querySelectorAll('#panels .alignmock[data-alk]').forEach((m) => { const o = D.alignoff[`${m.closest('.panel').dataset.id}|${m.dataset.alk}`]; const lg = m.querySelector('.al-logo'); if (lg) lg.style.translate = o ? `${o.x}cqw ${o.y}cqw` : ''; });
    document.querySelectorAll('#panels > .panel img[data-orig]').forEach((img) => { if (D.boxbg[boxKey(img)]) paintBox(img); });
    recolor();
    /* matriz de arquétipos: posição (x/y em %) e nome de cada ponto */
    document.querySelectorAll('#panels > .panel').forEach((p) => p.querySelectorAll('.arqmap').forEach((m, mi) => m.querySelectorAll('.am-dot').forEach((dot, di) => {
      const k = `${p.dataset.id}|pos|${mi}|${di}`; dot.dataset.kp = k;
      const v = D.positions[k]; if (!v) return;
      if (v.x != null) dot.style.left = v.x + '%'; if (v.y != null) dot.style.top = v.y + '%';
      if (v.label != null) { const i = dot.querySelector('i'); dot.textContent = v.label; if (i) dot.prepend(i); }
    })));
    page();
  }
  /* cores: troca um HEX em todo o manual (blocos, faixas, exemplos, textos) + dados do swatch */
  const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');
  function recolor() {
    const map = Object.entries(D.colors || {}).filter(([o, v]) => v && isHex(v.hex));
    if (!map.length) return;
    const root = document.getElementById('panels');
    const rx = new RegExp(map.map(([o]) => o.replace('#', '#')).join('|'), 'gi');
    const to = (m) => (map.find(([o]) => o.toUpperCase() === m.toUpperCase()) || [, { hex: m }])[1].hex;
    root.querySelectorAll('[style]').forEach((el) => { const s = el.getAttribute('style'); if (rx.test(s)) el.setAttribute('style', s.replace(rx, to)); rx.lastIndex = 0; });
    root.querySelectorAll('[data-copy]').forEach((el) => { if (rx.test(el.dataset.copy)) el.dataset.copy = el.dataset.copy.replace(rx, to); rx.lastIndex = 0; });
    root.querySelectorAll('[fill], [stroke], [stop-color]').forEach((el) => ['fill', 'stroke', 'stop-color'].forEach((at) => { const v = el.getAttribute(at); if (v && rx.test(v)) el.setAttribute(at, v.replace(rx, to)); rx.lastIndex = 0; }));
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (rx.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(rx, to); rx.lastIndex = 0; }
    const rs = document.documentElement.style;
    for (let i = 0; i < rs.length; i++) { const p = rs[i], v = rs.getPropertyValue(p); if (rx.test(v)) rs.setProperty(p, v.replace(rx, to)); rx.lastIndex = 0; }
    map.forEach(([, v]) => root.querySelectorAll(`.swatch .copybtn[data-copy="${v.hex}"]`).forEach((b) => {
      const sw = b.closest('.swatch'), btns = sw.querySelectorAll('.copybtn');
      if (v.name != null) { const h = sw.querySelector('.hexname'); if (h) h.textContent = v.name; }
      if (v.sub != null) { const s = sw.querySelector('.meta .name'); if (s) s.textContent = v.sub; }
      const fill = sw.querySelector('.fill'); if (fill && window.isDark) fill.style.color = window.isDark(v.hex) ? '#fff' : '#1a1a1a';
      btns.forEach((x) => {
        if (v.rgb && /^RGB/.test(x.textContent)) { x.dataset.copy = v.rgb; x.textContent = `RGB ${v.rgb} ⧉`; delete x.dataset.orig; }
        if (v.cmyk && /^CMYK/.test(x.textContent)) { x.dataset.copy = v.cmyk; x.textContent = `CMYK ${v.cmyk} ⧉`; delete x.dataset.orig; }
      });
    }));
  }
  /* árvore de decisão: chave por página + ordem; troca a definição e redesenha */
  function dtKey(box) { const p = box.closest('.panel'); return p.dataset.id + '|dt|' + [...p.querySelectorAll('[data-dt]')].indexOf(box); }
  function dtRefresh(box, def) {
    window.__DT[box.dataset.dt] = def; box.dataset.path = '';
    const st = box.querySelector('.dt-steps'); if (st) st.innerHTML = window.T.dtSteps(def, []);
    const g = box.querySelector('.dt-all .grid');
    if (g) g.innerHTML = Object.entries(def.outcomes || {}).map(([n, t]) => `<div class="dt-card"><span class="dt-n">${n}</span><p class="copytext">${t}</p></div>`).join('');
  }
  const currentId = () => (document.querySelector('#panels > .panel.active') || {}).dataset?.id;
  function page() {
    const id = currentId(); if (!id) return;
    const t = $('#pageTitle'), s = $('#pageSub');
    if (D.titles[id] != null && t && t.firstChild && t.firstChild.nodeType === 3) t.firstChild.textContent = D.titles[id];
    if (D.subs[id] != null && s) s.innerHTML = D.subs[id];
    if (isAdmin && s) s.contentEditable = 'true';
  }
  document.addEventListener('manual:page', page);

  /* ---------- módulos do projeto: quais seções fazem parte deste manual ---------- */
  function modsForm() {
    const M = window.MODULES; if (!M) return;
    const base = new Set(M.base()), off = new Set(M.off());
    const secs = M.sections(), groups = [];
    secs.forEach((s) => { const k = s.group || s.part; let g = groups.find((x) => x.k === k); if (!g) groups.push(g = { k, list: [] }); g.list.push(s); });
    /* blocos opcionais entram logo depois do grupo da página onde aparecem */
    const OPTS = M.optionals ? M.optionals() : [];
    const optsOf = (g) => { const o = OPTS.filter((x) => g.list.some((s) => s.id === x.sec)); return o.length ? `<fieldset><legend>Blocos opcionais · ${esc(String(g.k).replace(/^\s*\d+\s*·\s*/, ''))}</legend>${o.map((x) => `<label><input type="checkbox" value="opt:${esc(x.id)}"${off.has('opt:' + x.id) ? '' : ' checked'}> ${esc(x.label)}${x.page ? ` <span class="hint" style="margin:0">· ${esc(x.page)}</span>` : ''}</label>`).join('')}</fieldset>` : ''; };
    const m = modal(`<h3>Módulos do projeto</h3>
      <p class="hint">Desmarque as seções que não fazem parte deste projeto. Elas ficam apagadas no menu e na capa, sem clique, com o aviso “Esse módulo ainda não faz parte do seu projeto”. No modo edição continuam abertas para você preencher antes de ativar.</p>
      <div class="adm-mods">${groups.map((g) => `<fieldset><legend>${esc(String(g.k).replace(/^\s*\d+\s*·\s*/, ''))}</legend>${g.list.map((s) => `<label class="${base.has(s.id) ? 'lock' : ''}"><input type="checkbox" value="${esc(s.id)}"${off.has(s.id) ? '' : ' checked'}${base.has(s.id) ? ' disabled' : ''}> ${esc(s.label)}${base.has(s.id) ? ' <span class="hint" style="margin:0">(desativado no brand.js)</span>' : ''}</label>`).join('')}</fieldset>${optsOf(g)}`).join('')}
</div>
      <div class="adm-row"><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Aplicar</button></div>`);
    m.querySelector('[data-save]').addEventListener('click', () => {
      const list = [...m.querySelectorAll('.adm-mods input:not(:disabled)')].filter((i) => !i.checked).map((i) => i.value);
      commit((dd) => { dd.modulesOff = list; });
      M.set(list); m.remove();
    });
  }
  function modal(html) {
    const m = document.createElement('div');
    m.className = 'adm-modal';
    m.innerHTML = `<div class="adm-card">${html}</div>`;
    m.addEventListener('click', (e) => { if (e.target === m || e.target.dataset.close != null) m.remove(); });
    document.body.appendChild(m);
    return m;
  }
  /* substitutos de alert/confirm/prompt (bloqueados em alguns navegadores/iframes) */
  const uiAlert = (msg) => new Promise((res) => { const m = modal(`<p>${esc(msg)}</p><div class="adm-row"><button type="button" class="pri" data-close>Ok</button></div>`); m.addEventListener('click', () => { if (!document.body.contains(m)) res(); }); m.querySelector('.pri').addEventListener('click', () => res()); });
  const uiConfirm = (msg) => new Promise((res) => {
    const m = modal(`<p>${esc(msg)}</p><div class="adm-row"><button type="button" data-no>Cancelar</button><button type="button" class="pri" data-yes>Confirmar</button></div>`);
    m.querySelector('[data-yes]').addEventListener('click', () => { m.remove(); res(true); });
    m.querySelector('[data-no]').addEventListener('click', () => { m.remove(); res(false); });
  });
  const uiPrompt = (label, value = '', type = 'text') => new Promise((res) => {
    const m = modal(`<label>${esc(label)}<input type="${type}" value="${esc(value)}"></label><div class="adm-row"><button type="button" data-no>Cancelar</button><button type="button" class="pri" data-yes>Ok</button></div>`);
    const inp = m.querySelector('input'); setTimeout(() => inp.focus(), 30);
    const done = (v) => { m.remove(); res(v); };
    m.querySelector('[data-yes]').addEventListener('click', () => done(inp.value));
    m.querySelector('[data-no]').addEventListener('click', () => done(null));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(inp.value); if (e.key === 'Escape') done(null); });
  });

  /* ---------- link discreto no rodapé ---------- */
  const foot = $('#sideFoot');
  if (foot) {
    const a = document.createElement('button');
    a.type = 'button'; a.className = 'adm-link'; a.textContent = isAdmin ? 'Sair do modo edição' : 'Área do administrador';
    a.addEventListener('click', async () => {
      if (isAdmin) { store.on = false; location.reload(); return; }
      if (!CFG.passwordHash) { uiAlert('Defina admin.passwordHash em content/brand.js.'); return; }
      const pw = await uiPrompt('Senha do administrador', '', 'password');
      if (pw == null) return;
      if (fnv(pw) !== CFG.passwordHash) { uiAlert('Senha incorreta.'); return; }
      store.on = true; location.reload();
    });
    foot.appendChild(a);
  }

  apply();
  if (!isAdmin) return;

  /* ============================================================
     A PARTIR DAQUI: só no modo edição
     ============================================================ */
  document.body.classList.add('adm');
  if (window.MODULES) window.MODULES.set(D.modulesOff); /* refaz o menu com a visão completa (numeração original) */
  /* fundo do quadro de cada versão de cor das assinaturas (só a prévia; o download continua sendo o SVG transparente) */
  (function sigBg() {
    const hex6 = (c) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); return m ? '#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join('') : (/^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff'); };
    document.querySelectorAll('[data-sig-page]').forEach((page) => {
      const row = page.querySelector('[data-sig-seg]'); if (!row) return;
      const ui = document.createElement('div'); ui.className = 'adm-sigbg';
      row.parentElement.insertAdjacentElement('afterend', ui);
      const draw = () => {
        const mode = page.dataset.mode, st = page.querySelector('.sig-stage');
        ui.innerHTML = `<span title="Cor de fundo da prévia" aria-label="Cor de fundo da prévia" style="display:inline-grid">${ICON_FILL}</span> <b>${esc(window.SIGMODES.label(mode))}</b> <input type="color" title="Cor de fundo da prévia" value="${hex6(window.SIGMODES.bg(mode) || (st ? getComputedStyle(st).backgroundColor : ''))}"> ${D.sigbg[mode] ? '<button type="button" data-sigbg-reset>Voltar ao padrão</button>' : ''}`;
        ui.querySelector('input').addEventListener('input', (e) => { window.SIGBG = Object.assign({}, D.sigbg, { [mode]: e.target.value.toUpperCase() }); window.SIGMODES.paint(page); });
        ui.querySelector('input').addEventListener('change', (e) => { const v = e.target.value.toUpperCase(); commit((d) => { d.sigbg[mode] = v; }); window.SIGBG = D.sigbg; draw(); });
        const rb = ui.querySelector('[data-sigbg-reset]');
        if (rb) rb.addEventListener('click', () => { commit((d) => { delete d.sigbg[mode]; }); window.SIGBG = D.sigbg; window.SIGMODES.paint(page); draw(); });
      };
      page.addEventListener('click', (e) => { if (e.target.closest('[data-sig-seg] button')) setTimeout(draw, 0); });
      new MutationObserver(() => setTimeout(draw, 0)).observe(row.parentElement, { childList: true });
      draw();
    });
  })();
  /* clique no ✓/✕ de qualquer card: alterna certo/errado */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#panels .dd > .hd .badge'); if (!b) return;
    const el = b.closest('.dd'), k = el.dataset.ddkey; if (!k) return;
    e.preventDefault(); e.stopPropagation();
    const ok = !el.classList.contains('ok'); setDD(el, ok);
    commit((d) => { d.dd[k] = ok ? 'ok' : 'no'; });
  }, true);
  /* alinhamento: arrastar o logo (ajuste óptico); duplo clique volta ao automático */
  document.addEventListener('pointerdown', (e) => {
    const lg = e.target.closest('#panels .alignmock .al-logo'); if (!lg) return;
    e.preventDefault();
    const m = lg.closest('.alignmock'), k = `${m.closest('.panel').dataset.id}|${m.dataset.alk}`, w = m.getBoundingClientRect().width / 100;
    const o0 = D.alignoff[k] || { x: 0, y: 0 }, sx = e.clientX, sy = e.clientY; let o = o0;
    lg.setPointerCapture(e.pointerId);
    /* só horizontal: o ajuste óptico não pode desalinhar o logo na vertical */
    const mv = (ev) => { o = { x: +(o0.x + (ev.clientX - sx) / w).toFixed(2), y: 0 }; lg.style.translate = `${o.x}cqw ${o.y}cqw`; };
    const up = () => { lg.removeEventListener('pointermove', mv); lg.removeEventListener('pointerup', up); if (o !== o0) commit((d) => { d.alignoff[k] = o; }); };
    lg.addEventListener('pointermove', mv); lg.addEventListener('pointerup', up);
  });
  document.addEventListener('dblclick', (e) => {
    const lg = e.target.closest('#panels .alignmock .al-logo'); if (!lg) return;
    const m = lg.closest('.alignmock'), k = `${m.closest('.panel').dataset.id}|${m.dataset.alk}`;
    lg.style.translate = ''; commit((d) => { delete d.alignoff[k]; });
  });
  /* redução: referência (largura/altura) e mínimos por assinatura */
  (function reduceEdit() {
    document.querySelectorAll('[data-reduce-page]').forEach((pg) => {
      const head = document.createElement('div'); head.className = 'adm-red';
      pg.prepend(head);
      const draw = () => {
        const st = T.reduceState(D.reduce);
        head.innerHTML = `Medida de referência: <span class="seg">${['largura', 'altura'].map((b) => `<button type="button" data-red-set="${b}"${st.by === b ? ' class="on"' : ''}>${b[0].toUpperCase() + b.slice(1)}</button>`).join('')}</span>`;
        pg.querySelectorAll('.reducemock[data-red-sig]').forEach((m) => {
          const card = m.closest('.sig-card'); let ui = card.querySelector('.adm-red-sig');
          if (!ui) { ui = document.createElement('div'); ui.className = 'adm-red adm-red-sig'; card.appendChild(ui); }
          const v = st.get(m.dataset.redSig);
          ui.innerHTML = `Mínimo: <input type="number" min="0" step="any" data-red-k="print" value="${v.print}"> mm <input type="number" min="0" step="any" data-red-k="digital" value="${v.digital}"> px`;
        });
        T.__redPaint(pg, st);
      };
      pg.addEventListener('click', (e) => { const b = e.target.closest('[data-red-set]'); if (!b) return; commit((d) => { d.reduce = Object.assign({}, d.reduce, { by: b.dataset.redSet }); }); draw(); });
      pg.addEventListener('change', (e) => {
        const inp = e.target.closest('[data-red-k]'); if (!inp) return;
        const id = inp.closest('.sig-card').querySelector('[data-red-sig]').dataset.redSig, val = inp.value.trim();
        commit((d) => { d.reduce = Object.assign({ sig: {} }, d.reduce); d.reduce.sig = Object.assign({}, d.reduce.sig); d.reduce.sig[id] = Object.assign({}, d.reduce.sig[id], { [inp.dataset.redK]: val === '' ? '' : +val }); });
        draw();
      });
      draw();
    });
  })();
  (function dragSort() {
    let drag = null;
    const prep = () => document.querySelectorAll('#panels [data-sitem], #panels [data-addimgs] > [data-addimg]').forEach((it) => { it.draggable = true; it.querySelectorAll('img').forEach((im) => { im.draggable = false; }); });
    prep(); new MutationObserver(prep).observe(document.getElementById('panels'), { childList: true, subtree: true });
    document.addEventListener('dragstart', (e) => { const it = e.target.closest && e.target.closest('[data-sitem], [data-addimg]'); if (!it) return; drag = it; it.classList.add('adm-dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', it.dataset.sitem); } catch (x) {} });
    document.addEventListener('dragend', () => { if (drag) drag.classList.remove('adm-dragging'); document.querySelectorAll('.adm-drop').forEach((x) => x.classList.remove('adm-drop')); drag = null; });
    /* fixas: qualquer grade reordenável da mesma página; imagens de bloco adicionado: só dentro do próprio bloco */
    const ok = (c) => c && drag && (c === drag.parentElement || (c.dataset.sort && drag.parentElement.dataset.sort && c.closest('.panel') === drag.closest('.panel')));
    document.addEventListener('dragover', (e) => {
      if (!drag) return;
      const c = e.target.closest && e.target.closest('[data-sort], [data-addimgs]'); if (!ok(c)) return;
      e.preventDefault();
      const over = e.target.closest('[data-sitem], [data-addimg]');
      if (over && over !== drag && over.parentElement === c) { const r = over.getBoundingClientRect(); const after = (e.clientX - r.left) > r.width / 2; c.insertBefore(drag, after ? over.nextSibling : over); }
      else if (!over) c.appendChild(drag);
      document.querySelectorAll('.adm-drop').forEach((x) => x !== c && x.classList.remove('adm-drop')); c.classList.add('adm-drop');
    });
    document.addEventListener('drop', (e) => {
      if (!drag) return; e.preventDefault(); const c = drag.parentElement;
      if (c.dataset.addimgs) {
        const box = c.closest('[data-added]'), { sid, id } = addedItem(box), order = [...c.children].map((x) => +x.dataset.addimg);
        commit((d) => { const x = (d.added[sid] || []).find((y) => String(y.id) === id); if (x && x.imgs) x.imgs = order.map((i) => x.imgs[i]); });
        box.outerHTML = addedHTML(sid, (D.added[sid] || []).find((x) => String(x.id) === id));
        return;
      }
      saveSort(c.closest('.panel'));
    });
  })();
  const commit = (fn) => {
    const h = store.hist; h.push(JSON.stringify(D)); store.hist = h;
    fn(D); store.draft = D; bar();
  };
  const changes = () => {
    const d = D, p = PUB, n = (a, b) => Object.keys(Object.assign({}, a, b)).filter((k) => a[k] !== b[k]).length;
    return {
      texts: n(d.texts, p.texts) + n(d.titles, p.titles) + n(d.subs, p.subs),
      images: n(d.images, p.images),
      removed: d.removed.filter((k) => !p.removed.includes(k)).length + p.removed.filter((k) => !d.removed.includes(k)).length,
      added: JSON.stringify(d.added) === JSON.stringify(p.added) ? 0 : Object.values(d.added).flat().length,
      modules: JSON.stringify([...(d.modulesOff || [])].sort()) === JSON.stringify([...(p.modulesOff || [])].sort()) ? 0 : 1,
      colors: Object.keys(Object.assign({}, d.colors, p.colors || {})).filter((k) => JSON.stringify(d.colors[k]) !== JSON.stringify((p.colors || {})[k])).length,
      positions: Object.keys(Object.assign({}, d.positions, p.positions || {})).filter((k) => JSON.stringify(d.positions[k]) !== JSON.stringify((p.positions || {})[k])).length,
      sort: JSON.stringify(d.sort || {}) === JSON.stringify(p.sort || {}) ? 0 : Object.keys(Object.assign({}, d.sort, p.sort || {})).filter((k) => JSON.stringify(d.sort[k]) !== JSON.stringify((p.sort || {})[k])).length,
      reduce: JSON.stringify(d.reduce || {}) === JSON.stringify(p.reduce || {}) ? 0 : 1,
      grid: JSON.stringify(d.gridcfg || null) === JSON.stringify(p.gridcfg || null) ? 0 : 1,
      caps: JSON.stringify(d.caps || {}) === JSON.stringify(p.caps || {}) && JSON.stringify(d.filtros || {}) === JSON.stringify(p.filtros || {}) ? 0 : 1,
      ap: JSON.stringify(d.ap || {}) === JSON.stringify(p.ap || {}) && JSON.stringify(d.aphl || null) === JSON.stringify(p.aphl || null) ? 0 : 1,
      fflayouts: JSON.stringify(d.fflayouts || null) === JSON.stringify(p.fflayouts || null) && JSON.stringify(d.ffcombos || null) === JSON.stringify(p.ffcombos || null) && JSON.stringify(d.ffmatrix || null) === JSON.stringify(p.ffmatrix || null) ? 0 : 1,
      dd: Object.keys(Object.assign({}, d.dd, p.dd || {})).filter((k) => d.dd[k] !== (p.dd || {})[k]).length,
      alignoff: Object.keys(Object.assign({}, d.alignoff, p.alignoff || {})).filter((k) => JSON.stringify(d.alignoff[k]) !== JSON.stringify((p.alignoff || {})[k])).length,
      boxbg: Object.keys(Object.assign({}, d.boxbg, p.boxbg || {})).filter((k) => d.boxbg[k] !== (p.boxbg || {})[k]).length,
      sigbg: Object.keys(Object.assign({}, d.sigbg, p.sigbg || {})).filter((k) => d.sigbg[k] !== (p.sigbg || {})[k]).length,
      frames: Object.keys(Object.assign({}, d.frames, p.frames || {})).filter((k) => JSON.stringify(d.frames[k]) !== JSON.stringify((p.frames || {})[k])).length,
      trees: Object.keys(Object.assign({}, d.dtrees, p.dtrees || {})).filter((k) => JSON.stringify(d.dtrees[k]) !== JSON.stringify((p.dtrees || {})[k])).length,
    };
  };

  /* ---------- barra inferior ---------- */
  const B_ = document.createElement('div');
  B_.className = 'adm-bar';
  document.body.appendChild(B_);
  function bar() {
    const c = changes(), total = c.texts + c.images + c.removed + c.added + c.trees + c.positions + c.colors + c.modules + c.frames + c.sort + c.sigbg + c.boxbg + c.dd + c.alignoff + c.reduce + c.fflayouts + c.caps + c.ap + c.grid;
    B_.innerHTML = `
      <span class="adm-st"><b>Modo edição</b> · ${total ? `rascunho com ${total} alteração(ões) não publicada(s)` : 'sem alterações pendentes'}</span>
      <span class="adm-actions">
        <button type="button" data-adm="undo" ${store.hist.length ? '' : 'disabled'}>Desfazer</button>
        <button type="button" data-adm="restore">Restaurar original desta página</button>
        <button type="button" data-adm="discard" ${total ? '' : 'disabled'}>Descartar rascunho</button>
        <button type="button" data-adm="import">Importar doc</button>
        <button type="button" data-adm="mods">Módulos do projeto</button>
        <button type="button" data-adm="gh">GitHub</button>
        <button type="button" class="pri" data-adm="review" ${total ? '' : 'disabled'}>Revisar e publicar</button>
        <button type="button" data-adm="exit">Sair</button>
      </span>`;
  }
  bar();

  /* ---------- edição de texto ---------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('.adm-bar, .adm-float, .adm-modal, .adm-tools, .adm-link')) return;
    const t = e.target.closest('[data-kt]');
    if (t) {
      e.preventDefault(); e.stopPropagation();
      if (t.contentEditable !== 'true') { t.dataset.before = t.innerHTML; t.contentEditable = 'true'; t.focus(); }
      return;
    }
    if (e.target.closest('#pageTitle') && !e.target.closest('.info')) {
      const id = currentId(), tn = $('#pageTitle').firstChild;
      uiPrompt('Título da página', tn ? tn.textContent : '').then((v) => { if (v != null && tn) { tn.textContent = v; commit((d) => { d.titles[id] = v; }); } });
    }
  }, true);
  document.addEventListener('focusout', (e) => {
    const t = e.target;
    if (t.id === 'pageSub') { const id = currentId(); if (t.dataset.before != null && t.innerHTML !== t.dataset.before) commit((d) => { d.subs[id] = t.innerHTML; }); delete t.dataset.before; return; }
    if (!t.dataset || !t.dataset.kt) return;
    t.contentEditable = 'false';
    if (t.innerHTML === t.dataset.before) return;
    const k = t.dataset.kt, html = t.innerHTML;
    commit((d) => {
      if (k.startsWith('add|') && /^c\d+$/.test(k.split('|')[3] || '')) { const [, sid, id] = k.split('|'); const it = (d.added[sid] || []).find((x) => String(x.id) === id); const w = t.closest('[data-added]'); if (it && w) it.html = cleanClone(w).innerHTML; }
      else if (k.startsWith('add|')) { const [, sid, id, field] = k.split('|'); const it = (d.added[sid] || []).find((x) => String(x.id) === id); if (it) it[field || 'html'] = html.replace(/^(<br>)+$/, ''); }
      else d.texts[k] = html;
    });
  });
  document.addEventListener('focusin', (e) => { if (e.target.id === 'pageSub') e.target.dataset.before = e.target.innerHTML; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur(); });

  /* ---------- imagens e blocos: barra flutuante ---------- */
  const F = document.createElement('div');
  F.className = 'adm-float'; F.hidden = true;
  document.body.appendChild(F);
  let target = null;
  const fileIn = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', hidden: true });
  document.body.appendChild(fileIn);
  const readImg = (file) => new Promise((res, rej) => {
    if (file.size > 3 * 1024 * 1024) { uiAlert('Imagem acima de 3 MB. Comprima antes de enviar.'); return rej(); }
    const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file);
  });
  const pick = () => new Promise((res) => { fileIn.value = ''; fileIn.onchange = () => fileIn.files[0] && readImg(fileIn.files[0]).then(res).catch(() => {}); fileIn.click(); });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.adm-float, .adm-bar, .adm-modal')) return;
    const col = e.target.closest('#panels .swatch, #panels [data-copy]');
    const colHex = col && (col.classList.contains('swatch') ? (col.querySelector('.copybtn') || {}).dataset?.copy : col.dataset.copy);
    const img = isHex(colHex) || e.target.closest('.ap-tile, .ap-feature, .ap-ph-half') ? null : e.target.closest('#panels img, #panels .imgph');
    const kb = e.target.closest('#panels [data-kb]');
    const blk = e.target.closest('#panels [data-added]') || (kb && !kb.classList.contains('alignmock') ? kb : null) || e.target.closest('#panels .dd');
    const el = (isHex(colHex) && col) || img || blk;
    if (!el || el === target) return;
    target = el;
    const r = el.getBoundingClientRect();
    F.style.top = Math.max(8, r.top + 8) + 'px';
    F.style.left = Math.max(8, r.right - 8) + 'px';
    F.innerHTML = el === col
      ? `<button type="button" data-f="color" class="adm-ico" title="Editar cor" aria-label="Editar cor">${ICON_FILL}</button>`
      : img
      ? `${img.tagName === 'IMG' && !img.closest('[data-addimg], .adm-clone, .alignmock, .reducemock') && (img.closest('.panel') || {}).dataset?.id?.startsWith('pos-') ? '<button type="button" data-f="frame">Enquadrar</button>' : ''}${img.tagName === 'IMG' && !img.closest('[data-addimg], .adm-clone') && visPage((img.closest('.panel') || {}).dataset?.id) && !img.closest('.sig-stage') && img.closest('.box') ? `<button type="button" data-f="boxbg" class="adm-ico" title="Cor de fundo" aria-label="Cor de fundo">${ICON_FILL}</button>` : ''}${img.closest('.alignmock, .reducemock') ? '' : '<button type="button" data-f="swap">Trocar imagem</button><button type="button" data-f="del">Remover</button>'}`
      : `<button type="button" data-f="dup" class="adm-ico" title="Duplicar bloco" aria-label="Duplicar bloco"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" style="pointer-events:none"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>${el.dataset.kb || el.dataset.added ? '<button type="button" data-f="del">Remover bloco</button>' : ''}`;
    F.hidden = false;
  });
  document.querySelector('.main').addEventListener('scroll', () => { F.hidden = true; target = null; }, { passive: true });
  window.addEventListener('scroll', () => { F.hidden = true; target = null; }, { passive: true });
  F.addEventListener('click', async (e) => {
    const act = e.target.dataset.f; if (!act || !target) return;
    const el = target;
    const added = el.closest('[data-added]');
    if (act === 'dup') {
      const p = el.closest('.panel'), sid = p.dataset.id;
      const src = el.dataset.added ? el : outerBlock(el) || el;
      const html = el.dataset.added && el.classList.contains('adm-clone') ? cleanClone(el).innerHTML : cleanClone(src).outerHTML;
      const id = Date.now(), after = el.dataset.added ? ((D.added[sid] || []).find((x) => 'add|' + sid + '|' + x.id === el.dataset.added) || {}).after || '' : anchorKey(src);
      const it = { id, type: 'clone', html, after };
      commit((d) => { (d.added[sid] = d.added[sid] || []).push(it); });
      const t = document.createElement('div'); t.innerHTML = addedHTML(sid, it); src.insertAdjacentElement('afterend', t.firstElementChild);
      F.hidden = true; target = null; return;
    }
    const cl = el.closest && el.closest('.adm-clone');
    if (cl && act === 'swap') {
      const src = await pick(); if (!src) return;
      const img = el.tagName === 'IMG' ? el : el.querySelector('img'); if (img) { img.src = src; img.style.display = ''; }
      const [, sid, id] = cl.dataset.added.split('|');
      commit((d) => { const x = (d.added[sid] || []).find((y) => String(y.id) === id); if (x) x.html = cleanClone(cl).innerHTML; });
      F.hidden = true; target = null; return;
    }
    const ai = el.closest && el.closest('[data-addimg]');
    if (ai && (act === 'del' || act === 'swap')) {
      const box = ai.closest('[data-added]'), { sid, id } = addedItem(box), i = +ai.dataset.addimg;
      let src = null;
      if (act === 'swap') { src = await pick(); if (!src) return; }
      else if (!(await uiConfirm('Remover esta imagem do bloco?'))) return;
      commit((d) => { const x = (d.added[sid] || []).find((y) => String(y.id) === id); if (x && x.imgs) { if (src) x.imgs[i] = src; else x.imgs.splice(i, 1); } });
      box.outerHTML = addedHTML(sid, (D.added[sid] || []).find((x) => String(x.id) === id));
      F.hidden = true; target = null; return;
    }
    if (act === 'del') {
      if (!(await uiConfirm('Remover este item? Dá para desfazer.'))) return;
      if (added) { const [, sid, id] = added.dataset.added.split('|'); commit((d) => { d.added[sid] = (d.added[sid] || []).filter((x) => String(x.id) !== id); }); added.remove(); }
      else {
        const blk = el.closest('[data-kb]');
        if (!blk) return;
        commit((d) => { if (!d.removed.includes(blk.dataset.kb)) d.removed.push(blk.dataset.kb); });
        blk.remove();
      }
      F.hidden = true; target = null; return;
    }
    if (act === 'color') { colorEditor(el); F.hidden = true; target = null; return; }
    if (act === 'boxbg') { boxBgEditor(el.tagName === 'IMG' ? el : el.querySelector('img')); F.hidden = true; target = null; return; }
    if (act === 'frame') { frameEditor(el.tagName === 'IMG' ? el : el.querySelector('img')); F.hidden = true; target = null; return; }
    if (act === 'swap') {
      const src = await pick();
      let img = el.tagName === 'IMG' ? el : el.querySelector('img');
      const orig = img ? img.dataset.orig : el.dataset.src;
      if (!orig) { uiAlert('Não foi possível identificar esta imagem.'); return; }
      if (!img) { img = document.createElement('img'); img.dataset.orig = orig; img.style.cssText = 'width:100%; display:block; object-fit:cover; min-height:' + (el.offsetHeight || 140) + 'px'; el.replaceWith(img); }
      img.src = src; img.style.display = '';
      if (orig.startsWith('add|')) { const [, sid, id] = orig.split('|'); commit((d) => { const it = (d.added[sid] || []).find((x) => String(x.id) === id); if (it) it.src = src; }); }
      else commit((d) => { d.images[orig] = src; });
    }
  });

  /* ---------- enquadrar imagem adicionada: proporção + ponto de foco (não altera o arquivo) ---------- */
  const addedItem = (box) => { const [, sid, id] = box.dataset.added.split('|'); return { sid, id, it: (D.added[sid] || []).find((x) => String(x.id) === id) }; };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-addimg-btn]'); if (!b) return;
    const box = b.closest('[data-added]'); const { sid, id } = addedItem(box);
    const src = await pick(); if (!src) return;
    commit((d) => { const x = (d.added[sid] || []).find((y) => String(y.id) === id); if (x) (x.imgs = x.imgs || []).push(src); });
    box.outerHTML = addedHTML(sid, (D.added[sid] || []).find((x) => String(x.id) === id));
  });
  function frameEditor(img) {
    if (!img) return;
    const box = img.closest('[data-added]'), sid = img.closest('.panel').dataset.id;
    let it = null, fkey = null, ratio, pos;
    if (box) {
      const id = box.dataset.added.split('|')[2];
      it = (D.added[sid] || []).find((x) => String(x.id) === id); if (!it) return;
      ratio = it.ratio || ''; pos = it.pos || '50% 50%';
    } else {
      fkey = `${sid}|${img.dataset.orig}`;
      ratio = `${img.clientWidth || 4}/${img.clientHeight || 3}`;
      pos = (D.frames[fkey] || {}).pos || getComputedStyle(img).objectPosition || '50% 50%';
    }
    const R = [['', 'Original'], ['16/9', '16:9'], ['3/2', '3:2'], ['4/3', '4:3'], ['1/1', '1:1'], ['4/5', '4:5'], ['21/9', 'Faixa 21:9']];
    const m = modal(`<h3>Enquadrar imagem</h3>
      <p class="hint">${box ? 'Escolha a proporção e clique' : 'Clique'} (ou arraste) na imagem para definir o ponto que fica no centro do recorte. O arquivo original não muda.</p>
      ${box ? `<div class="adm-ratios">${R.map(([v, l]) => `<button type="button" data-r="${v}">${l}</button>`).join('')}</div>` : ''}
      <div class="adm-frame"><img src="${esc(img.getAttribute('src'))}" alt="" draggable="false"><span class="adm-focus"></span></div>
      <div class="adm-row">${box ? '' : '<button type="button" data-reset>Voltar ao padrão</button>'}<button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Aplicar</button></div>`);
    const fr = m.querySelector('.adm-frame'), im = fr.querySelector('img'), dot = fr.querySelector('.adm-focus');
    const draw = () => {
      m.querySelectorAll('[data-r]').forEach((b) => b.classList.toggle('pri', b.dataset.r === ratio));
      im.style.cssText = ratio ? `width:100%; display:block; aspect-ratio:${ratio}; object-fit:cover; object-position:${pos}` : 'width:100%; display:block';
      const [x, y] = pos.split(' '); dot.style.left = x; dot.style.top = y || x; dot.hidden = !ratio;
    };
    const rs = m.querySelector('.adm-ratios');
    if (rs) rs.addEventListener('click', (e) => { if (e.target.dataset.r != null) { ratio = e.target.dataset.r; draw(); } });
    let drag = false;
    const setPos = (e) => { const r = fr.getBoundingClientRect(); const cx = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)); const cy = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)); pos = `${Math.round(cx)}% ${Math.round(cy)}%`; draw(); };
    fr.addEventListener('pointerdown', (e) => { if (!ratio) return; drag = true; fr.setPointerCapture(e.pointerId); setPos(e); });
    fr.addEventListener('pointermove', (e) => { if (drag) setPos(e); });
    fr.addEventListener('pointerup', () => { drag = false; });
    const rb = m.querySelector('[data-reset]');
    if (rb) rb.addEventListener('click', () => { commit((d) => { delete d.frames[fkey]; }); img.style.objectPosition = img.dataset.pos0 || ''; m.remove(); });
    m.querySelector('[data-save]').addEventListener('click', () => {
      if (box) {
        const id = String(it.id);
        commit((d) => { const x = (d.added[sid] || []).find((y) => String(y.id) === id); if (x) { if (ratio) { x.ratio = ratio; x.pos = pos; } else { delete x.ratio; delete x.pos; } } });
        if (ratio) Object.assign(it, { ratio, pos }); else { delete it.ratio; delete it.pos; }
        box.outerHTML = addedHTML(sid, it);
      } else {
        commit((d) => { d.frames[fkey] = { pos }; });
        img.style.objectPosition = pos;
      }
      m.remove();
    });
    draw();
  }

  /* ---------- adicionar blocos no fim de cada página ---------- */
  function addTools(p) {
    if (p.querySelector(':scope > .adm-tools')) return;
    const t = document.createElement('div');
    t.className = 'adm-tools';
    t.innerHTML = `<button type="button" data-add="text">+ Bloco de texto</button><button type="button" data-add="image">+ Imagem</button>`;
    t.addEventListener('click', async (e) => {
      const type = e.target.dataset.add; if (!type) return;
      const sid = p.dataset.id, id = Date.now();
      let it = { id, type, html: 'Novo texto. Clique para editar.' };
      if (type === 'image') { const src = await pick(); it = { id, type, src }; }
      commit((d) => { (d.added[sid] = d.added[sid] || []).push(it); });
      p.querySelector(':scope > .adm-added').insertAdjacentHTML('beforeend', addedHTML(sid, it));
    });
    p.appendChild(t);
  }
  document.querySelectorAll('#panels > .panel').forEach(addTools);

  /* ---------- árvore de decisão: fluxo completo editável ---------- */
  const getAt = (o, path) => path.split('.').reduce((x, k) => x[/^\d+$/.test(k) ? +k : k], o);
  const firstOut = (def) => Object.keys(def.outcomes || {})[0] || '1';
  function dteHTML(def) {
    const outs = Object.keys(def.outcomes || {});
    const opts = (next) => `<option value="__q"${typeof next === 'object' ? ' selected' : ''}>→ próxima pergunta</option>` + outs.map((n) => `<option value="${n}"${String(next) === n ? ' selected' : ''}>→ resultado ${n}</option>`).join('');
    const node = (nd, path, depth) => `<div class="dte-q">
      <div class="dte-row"><span class="dte-tag">Pergunta</span><div class="dte-txt" contenteditable="true" data-dte="${path}|q">${nd.q}</div></div>
      <ul class="dte-ans">${nd.a.map(([label, next], j) => { const p = `${path}.a.${j}`; return `<li>
        <div class="dte-row"><span class="dte-tag alt">Resposta</span><div class="dte-txt" contenteditable="true" data-dte="${p}|0">${label}</div>
          <select data-dte-target="${p}">${opts(next)}</select><button type="button" class="dte-x" data-dte-del="${p}" title="Remover resposta">✕</button></div>
        ${typeof next === 'object' ? node(next, p + '.1', depth + 1) : ''}</li>`; }).join('')}</ul>
      <button type="button" class="dte-add" data-dte-add="${path}">+ resposta</button>
    </div>`;
    return `<div class="adm-dte flow">
      <div class="lbl" style="margin:0">Fluxo completo (modo edição)</div>
      ${node(def.start, 'start', 0)}
      <div class="lbl" style="margin:8px 0 0">Resultados</div>
      <div class="dte-outs">${outs.map((n) => `<div class="dte-row"><span class="dt-n">${n}</span><div class="dte-txt" contenteditable="true" data-dte="outcomes|${n}">${def.outcomes[n]}</div><button type="button" class="dte-x" data-dte-odel="${n}" title="Remover resultado">✕</button></div>`).join('')}</div>
      <button type="button" class="dte-add" data-dte-oadd>+ resultado</button>
    </div>`;
  }
  function dteMount(box) {
    const k = dtKey(box), def = clone(D.dtrees[k] || window.__DT[box.dataset.dt]);
    let ed = box.querySelector('.adm-dte'); const html = dteHTML(def);
    if (ed) ed.outerHTML = html; else box.insertAdjacentHTML('beforeend', html);
    ed = box.querySelector('.adm-dte'); ed._def = def; ed._key = k;
  }
  const dteSave = (ed, box) => { const def = clone(ed._def); commit((d) => { d.dtrees[ed._key] = def; }); dtRefresh(box, def); dteMount(box); };
  document.querySelectorAll('[data-dt]').forEach(dteMount);
  document.addEventListener('focusin', (e) => { if (e.target.dataset && e.target.dataset.dte) e.target.dataset.before = e.target.innerHTML; });
  document.addEventListener('focusout', (e) => {
    const t = e.target; if (!t.dataset || !t.dataset.dte || t.innerHTML === t.dataset.before) return;
    const ed = t.closest('.adm-dte'), box = t.closest('[data-dt]');
    const [path, key] = t.dataset.dte.split('|');
    getAt(ed._def, path)[/^\d+$/.test(key) && path !== 'outcomes' ? +key : key] = t.innerHTML;
    dteSave(ed, box);
  });
  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-dte-target]'); if (!s) return;
    const ed = s.closest('.adm-dte'), box = s.closest('[data-dt]'), ans = getAt(ed._def, s.dataset.dteTarget);
    const f = firstOut(ed._def);
    ans[1] = s.value === '__q' ? { q: 'Nova pergunta', a: [['Sim', f], ['Não', f]] } : s.value;
    dteSave(ed, box);
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-dte-add], [data-dte-del], [data-dte-oadd], [data-dte-odel]'); if (!b) return;
    const ed = b.closest('.adm-dte'), box = b.closest('[data-dt]'), def = ed._def;
    if (b.dataset.dteAdd) getAt(def, b.dataset.dteAdd).a.push(['Nova resposta', firstOut(def)]);
    if (b.dataset.dteDel) {
      const parts = b.dataset.dteDel.split('.'), j = +parts.pop(); parts.pop();
      const nd = getAt(def, parts.join('.'));
      if (nd.a.length <= 1) { uiAlert('Cada pergunta precisa de pelo menos uma resposta.'); return; }
      if (!(await uiConfirm('Remover esta resposta e tudo que vem depois dela?'))) return;
      nd.a.splice(j, 1);
    }
    if (b.dataset.dteOadd != null) {
      const ks = Object.keys(def.outcomes || {});
      const nk = ks.every((x) => /^\d+$/.test(x)) ? String(Math.max(0, ...ks.map(Number)) + 1) : String.fromCharCode((ks[ks.length - 1] || '@').charCodeAt(0) + 1);
      (def.outcomes = def.outcomes || {})[nk] = 'Novo resultado.';
    }
    if (b.dataset.dteOdel) {
      const n = b.dataset.dteOdel;
      if (JSON.stringify(def.start).includes(`"${n}"`) || new RegExp(`,${n}\\]`).test(JSON.stringify(def.start))) { uiAlert(`O resultado ${n} ainda é usado por alguma resposta. Mude essas respostas antes de remover.`); return; }
      delete def.outcomes[n];
    }
    dteSave(ed, box);
  });

  /* ---------- figura e fundo: editor de uma combinação (cores da paleta + proporções) ---------- */
  function ffEditor(idx) {
    const list = T.ffLayouts(D.fflayouts || null).map((l) => ({ colors: l.colors.slice(), pct: l.pct.slice() }));
    const isNew = idx < 0 || idx >= list.length;
    const pal = T.ffPalette();
    let cur = isNew ? { colors: [pal[0] ? pal[0].hex : '#000000'], pct: [100] } : list[idx];
    const m = modal(`<h3>${isNew ? 'Nova amostra' : 'Editar amostra'}</h3>
      <p class="hint">Escolha as cores da paleta e a proporção de cada uma. Ao mudar uma porcentagem, as outras se ajustam para somar 100%. Para mudar a cor em si, use o balde na própria cor: ela muda no manual inteiro.</p>
      <div data-rows></div>
      <div class="adm-row" style="justify-content:flex-start"><button type="button" data-addc>+ Cor</button></div>
      <div class="adm-row">${isNew ? '' : '<button type="button" data-delc style="margin-right:auto">Remover amostra</button>'}<button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const rows = m.querySelector('[data-rows]');
    const draw = () => {
      rows.innerHTML = cur.colors.map((h, i) => `<div class="adm-ffrow" data-i="${i}">
        <i style="background:${h}"></i>
        <select data-k="hex">${pal.map((c) => `<option value="${c.hex}"${c.hex.toUpperCase() === h.toUpperCase() ? ' selected' : ''}>${esc(c.name)} · ${c.hex}</option>`).join('')}${pal.some((c) => c.hex.toUpperCase() === h.toUpperCase()) ? '' : `<option value="${h}" selected>${h} (fora da paleta)</option>`}</select>
        <input type="range" min="1" max="100" value="${cur.pct[i]}" data-k="pct">
        <input type="number" min="1" max="100" value="${cur.pct[i]}" data-k="pct">
        <button type="button" data-rm title="Remover cor" aria-label="Remover cor"${cur.colors.length < 2 ? ' disabled' : ''}>✕</button>
      </div>`).join('');
    };
    /* muda uma proporção e redistribui o resto entre as outras cores, mantendo a relação entre elas */
    const setPct = (i, v) => {
      const n = cur.pct.length; if (n < 2) { cur.pct = [100]; return; }
      v = Math.max(1, Math.min(100 - (n - 1), Math.round(+v || 0)));
      const others = cur.pct.map((p, j) => (j === i ? 0 : p)), s = others.reduce((a, b) => a + b, 0), rest = 100 - v;
      cur.pct = cur.pct.map((p, j) => (j === i ? v : Math.max(1, Math.round(s ? (p * rest) / s : rest / (n - 1)))));
      const diff = 100 - cur.pct.reduce((a, b) => a + b, 0), k = cur.pct.findIndex((p, j) => j !== i && p + diff >= 1);
      if (k >= 0) cur.pct[k] += diff;
    };
    rows.addEventListener('input', (e) => {
      const row = e.target.closest('[data-i]'); if (!row) return; const i = +row.dataset.i;
      if (e.target.dataset.k === 'hex') { cur.colors[i] = e.target.value; row.querySelector('i').style.background = e.target.value; return; }
      if (e.target.dataset.k === 'pct') {
        setPct(i, e.target.value);
        rows.querySelectorAll('[data-i]').forEach((r) => { const j = +r.dataset.i; r.querySelectorAll('[data-k="pct"]').forEach((x) => { if (x !== e.target) x.value = cur.pct[j]; }); });
      }
    });
    rows.addEventListener('change', (e) => { if (e.target.type === 'number') draw(); });
    rows.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]'); if (!b) return; const i = +b.closest('[data-i]').dataset.i;
      cur.colors.splice(i, 1); cur.pct.splice(i, 1); cur = T.ffNorm(cur); draw();
    });
    m.querySelector('[data-addc]').addEventListener('click', () => {
      const used = cur.colors.map((h) => h.toUpperCase()), c = pal.find((x) => !used.includes(x.hex.toUpperCase())) || pal[0];
      const n = cur.colors.length + 1, share = Math.round(100 / n);
      cur.colors.push(c ? c.hex : '#FFFFFF'); cur.pct = cur.pct.map((p) => p * (100 - share) / 100).concat(share); cur = T.ffNorm(cur); draw();
    });
    const save = (next) => { commit((d) => { d.fflayouts = next; }); ffPaint(); recolor(); m.remove(); };
    m.querySelector('[data-save]').addEventListener('click', () => { const next = list.slice(); if (isNew) next.push(T.ffNorm(cur)); else next[idx] = T.ffNorm(cur); save(next); });
    const del = m.querySelector('[data-delc]');
    if (del) del.addEventListener('click', async () => { m.remove(); if (await uiConfirm('Remover esta amostra?')) { const next = list.slice(); next.splice(idx, 1); commit((d) => { d.fflayouts = next; }); ffPaint(); recolor(); } });
    draw();
  }
  document.addEventListener('click', (e) => {
    if (!isAdmin) return;
    if (e.target.closest('[data-ff-add]')) ffEditor(-1);
    const b = e.target.closest('[data-ff-edit]'); if (b) ffEditor(+b.dataset.ffEdit);
    const c = e.target.closest('[data-ffc-edit]'); if (c) { const [k, i] = c.dataset.ffcEdit.split('|'); ffComboEditor(k, +i); }
    const apt = e.target.closest('#panels .ap-tile[data-ap]:not([data-ap-fixed])');
    if (apt && !e.target.closest('.adm-float')) {
      const k = apt.dataset.ap, cur = apt.dataset.apSt || apt.dataset.apAuto || 'ok';
      commit((d) => { d.ap = Object.assign({}, d.ap, { [k]: cur === 'no' ? 'ok' : 'no' }); }); apPaint(); recolor();
    }
    const ape = e.target.closest('[data-ap-edit]'); if (ape) apGroupEditor(ape.dataset.apEdit);
    const aph = e.target.closest('[data-aphl-edit]'); if (aph) apHLEditor(+aph.dataset.aphlEdit);
    const fxe = e.target.closest('[data-fx-edit]'); if (fxe) fxEditor(fxe.closest('[data-fxkey]'));
    if (e.target.closest('[data-gr-edit]')) grEditor();
    const cb = e.target.closest('[data-cap-edit]');
    if (cb) {
      const k = cb.dataset.capEdit, c = cb.previousElementSibling, cur = (D.caps && D.caps[k] !== undefined ? D.caps[k] : (c && c.dataset.capDef) || '');
      const m = modal(`<h3>Legenda</h3><textarea data-t rows="3" style="width:100%">${esc(cur)}</textarea><div class="adm-row">${cur ? '<button type="button" data-del style="margin-right:auto">Remover legenda</button>' : ''}<button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
      const put = (v) => { commit((d) => { d.caps = Object.assign({}, d.caps, { [k]: v }); }); apply(); m.remove(); };
      m.querySelector('[data-save]').addEventListener('click', () => put(m.querySelector('[data-t]').value.trim()));
      const del = m.querySelector('[data-del]'); if (del) del.addEventListener('click', () => put(''));
    }
    const mx = e.target.closest('[data-ffm-edit]'); if (mx) ffMatrixEditor(mx.dataset.ffmEdit);
    const r = e.target.closest('[data-ff-del]'); if (r) { const [k, i] = r.dataset.ffDel.split('|'); uiConfirm('Remover esta amostra?').then((ok) => { if (ok) ffSet(k, (l) => { l.splice(+i, 1); return l; }); }); }
  });
  /* Uso de imagens: filtro do tratamento (D.filtros[chave]) com prévia ao vivo na foto do exemplo */
  function fxEditor(fig) {
    const key = fig.dataset.fxkey, img = fig.querySelector('.im-pic img'), FX = T.fx, pal = T.ffPalette();
    const cur = Object.assign({ brilho: 0, contraste: 0, saturacao: 0, temperatura: 0, pb: 0, gradiente: null, intensidade: 100 }, JSON.parse(JSON.stringify(FX.of(fig) || {})));
    /* cores da paleta em destaque + "Outra cor" (seletor livre) */
    const inPal = (h) => pal.some((c) => c.hex.toUpperCase() === String(h).toUpperCase());
    const csel = (i, h) => `<select data-g="${i}"><optgroup label="Paleta da marca">${pal.map((c) => `<option value="${c.hex}"${String(h).toUpperCase() === c.hex.toUpperCase() ? ' selected' : ''}>${esc(c.name)} · ${c.hex}</option>`).join('')}</optgroup><option value="custom"${inPal(h) ? '' : ' selected'}>Outra cor…</option></select><input type="color" data-gc="${i}" value="${/^#[0-9a-f]{6}$/i.test(h) ? h : '#888888'}"${inPal(h) ? ' hidden' : ''}>`;
    const m = modal(`<h3>Editar tratamento</h3>
      <p class="hint">A foto do exemplo deve ser a original, sem tratamento. Os ajustes aparecem na hora na foto da página.</p>
      <div class="adm-fx">${FX.keys.map(([k, lb, mn, mx]) => `<label class="adm-fxrow"><span>${lb}</span><input type="range" min="${mn}" max="${mx}" value="${cur[k] || 0}" data-k="${k}"><output>${cur[k] || 0}</output></label>`).join('')}</div>
      <label class="adm-fxrow" style="margin-top:12px"><span>Gradient map</span><input type="checkbox" data-gon${cur.gradiente ? ' checked' : ''}><output></output></label>
      <div data-gbox${cur.gradiente ? '' : ' hidden'}>
        <div class="adm-fxg" data-gsel></div>
        <div class="adm-row" style="justify-content:flex-start"><button type="button" data-g3>+ 3ª cor</button></div>
        <label class="adm-fxrow"><span>Intensidade</span><input type="range" min="0" max="100" value="${cur.intensidade}" data-k="intensidade"><output>${cur.intensidade}</output></label>
      </div>
      <div class="adm-row"><button type="button" data-reset style="margin-right:auto">Sem tratamento</button><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const gbox = m.querySelector('[data-gbox]'), gsel = m.querySelector('[data-gsel]');
    const drawG = () => { const g = cur.gradiente || []; gsel.innerHTML = g.map((h, i) => `<div class="adm-ffrow adm-ffrow2 adm-fxgrow"><i style="background:${h}"></i><span>${i === 0 ? 'Sombras' : i === g.length - 1 ? 'Luzes' : 'Meios-tons'}</span>${csel(i, h)}</div>`).join(''); m.querySelector('[data-g3]').hidden = g.length >= 3; };
    let t = 0; const preview = () => { clearTimeout(t); t = setTimeout(() => {
      if (!img || !img.dataset.fxOrig) return; const o = new Image();
      o.onload = () => { try { img.dataset.fxBusy = 1; img.src = FX.render(o, cur, 1000).toDataURL('image/jpeg', 0.85); } catch (e) {} };
      o.src = img.dataset.fxOrig; }, 120); };
    m.addEventListener('input', (e) => {
      if (e.target.dataset.gc !== undefined) { cur.gradiente[+e.target.dataset.gc] = e.target.value; const sw = e.target.parentElement.querySelector('i'); if (sw) sw.style.background = e.target.value; preview(); return; }
      const k = e.target.dataset.k; if (k) { cur[k] = +e.target.value; e.target.nextElementSibling.value = e.target.value; preview(); } });
    m.addEventListener('change', (e) => {
      if (e.target.matches('[data-gon]')) { cur.gradiente = e.target.checked ? [pal[0] ? pal[0].hex : '#000000', (pal[pal.length - 1] || {}).hex || '#FFFFFF'] : null; gbox.hidden = !e.target.checked; drawG(); preview(); }
      if (e.target.dataset.g !== undefined) {
        const i = +e.target.dataset.g;
        if (e.target.value === 'custom') { const ci = e.target.parentElement.querySelector(`[data-gc="${i}"]`); ci.hidden = false; cur.gradiente[i] = ci.value; preview(); try { ci.showPicker ? ci.showPicker() : ci.click(); } catch (x) {} return; }
        cur.gradiente[i] = e.target.value;
        drawG(); preview();
      }
    });
    m.querySelector('[data-g3]').addEventListener('click', () => { const g = cur.gradiente; g.splice(1, 0, (pal[1] || pal[0] || { hex: '#888888' }).hex); drawG(); preview(); });
    const done = (val) => { commit((d) => { d.filtros = Object.assign({}, d.filtros, { [key]: val }); }); window.__FXD = D; T.fx.refresh(fig); m.remove(); };
    m.querySelector('[data-save]').addEventListener('click', () => done(cur));
    m.querySelector('[data-reset]').addEventListener('click', () => done({ brilho: 0, contraste: 0, saturacao: 0, temperatura: 0, pb: 0, gradiente: null, intensidade: 100 }));
    m.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => T.fx.refresh(fig)));
    drawG();
  }
  /* Aplicação da marca: estado de cada combinação de um grupo */
  function apGroupEditor(kind) {
    const g = document.querySelector(`[data-ap-group="${kind}"]`), pal = T.ffPalette();
    const auto = {}; if (g) g.querySelectorAll('.ap-tile[data-ap]').forEach((t) => { auto[t.dataset.ap] = t.dataset.apAuto || ''; });
    const bgs = [...new Set(pal.map((c) => c.hex.toUpperCase()))], vers = T.apVersions(kind), ov = D.ap || {};
    const nm = (h) => esc((pal.find((c) => c.hex.toUpperCase() === h) || {}).name || h);
    const rows = vers.map((v) => bgs.map((bg) => {
      const k = `${bg}|${v}`, a = auto[k]; if (a === 'missing') return '';
      const s = ov[k] || '', autoTxt = a === 'skip' ? 'mesma cor' : a === 'no' ? 'não recomendada' : 'recomendada';
      return `<label class="adm-aprow"><i style="background:${bg}"></i><span>${esc(T.apVerLabel(v))} sobre ${nm(bg)}</span><select data-k="${k}"><option value=""${s ? '' : ' selected'}>Automático (${autoTxt})</option><option value="ok"${s === 'ok' ? ' selected' : ''}>Recomendada</option><option value="no"${s === 'no' ? ' selected' : ''}>Não recomendada</option><option value="off"${s === 'off' ? ' selected' : ''}>Ocultar</option></select></label>`;
    }).join('')).join('');
    const m = modal(`<h3>Editar amostras</h3><p class="hint">Automático segue o contraste entre o arquivo da assinatura e o fundo. Também dá para clicar num quadro para alternar entre recomendada e não recomendada.</p><div class="adm-aplist">${rows || '<p class="hint">Nenhuma versão encontrada em assets/logos/assinaturas.</p>'}</div><div class="adm-row"><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    m.querySelector('[data-save]').addEventListener('click', () => {
      commit((d) => { const x = Object.assign({}, d.ap); m.querySelectorAll('select[data-k]').forEach((s) => { if (s.value) x[s.dataset.k] = s.value; else delete x[s.dataset.k]; }); d.ap = x; });
      apPaint(); recolor(); m.remove();
    });
  }
  /* Aplicação da marca: uma das principais variações (fundo + versões da assinatura) */
  function apHLEditor(idx) {
    const list = T.apHL(D.aphl || null), isNew = idx < 0 || idx >= list.length, pal = T.ffPalette();
    const cur = isNew ? { bg: '#FFFFFF', vers: ['positivo'], label: '' } : JSON.parse(JSON.stringify(list[idx]));
    const vers = ['principal', 'positivo', 'negativo', ...T.apVersions('mono')];
    const m = modal(`<h3>${isNew ? 'Nova amostra' : 'Editar amostra'}</h3>
      <div class="adm-ffrow adm-ffrow2"><i data-sw style="background:${cur.bg}"></i><span>Fundo</span><select data-bg>${pal.map((c) => `<option value="${c.hex}"${c.hex.toUpperCase() === String(cur.bg).toUpperCase() ? ' selected' : ''}>${esc(c.name)} · ${c.hex}</option>`).join('')}</select></div>
      <label class="adm-field">Título (vazio = "Fundo + nome da cor")<input data-label value="${esc(cur.label || '')}"></label>
      <div class="lbl" style="margin:12px 0 4px">Versões da assinatura</div>
      <div class="adm-ffchecks">${vers.map((v) => `<label><input type="checkbox" value="${v}"${cur.vers.includes(v) ? ' checked' : ''}><img src="${T.apFile(v)}" alt="" style="width:26px; height:26px; object-fit:contain; background:${cur.bg}; border-radius:6px" onerror="this.closest('label').remove()"><span>${esc(T.apVerLabel(v))}</span><small></small></label>`).join('')}</div>
      <div class="adm-row">${isNew ? '' : '<button type="button" data-delc style="margin-right:auto">Remover amostra</button>'}<button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    m.querySelector('[data-bg]').addEventListener('change', (e) => { m.querySelector('[data-sw]').style.background = e.target.value; m.querySelectorAll('.adm-ffchecks img').forEach((i) => { i.style.background = e.target.value; }); });
    m.querySelector('[data-save]').addEventListener('click', () => {
      const it = { bg: m.querySelector('[data-bg]').value, vers: [...m.querySelectorAll('.adm-ffchecks input:checked')].map((i) => i.value), label: m.querySelector('[data-label]').value.trim() };
      ffSet('aphl', (l) => { if (isNew) l.push(it); else l[idx] = it; return l; }); m.remove();
    });
    const del = m.querySelector('[data-delc]');
    if (del) del.addEventListener('click', async () => { m.remove(); if (await uiConfirm('Remover esta amostra?')) ffSet('aphl', (l) => { l.splice(idx, 1); return l; }); });
  }
  /* combinações possíveis: marcar quais cores aparecem sobre um fundo */
  function ffMatrixEditor(bg) {
    const pal = T.ffPalette(), FF = (B.colors || {}).figuraFundo || {}, min = FF.minContrast || 3;
    const row = document.querySelector(`[data-ff-matrix] .ff-row[data-ff-bg="${bg}"]`);
    const shown = row ? [...row.querySelectorAll('.ff-dot')].map((d) => d.dataset.copy.toUpperCase()) : [];
    const opts = pal.filter((c) => c.hex.toUpperCase() !== bg).map((c) => ({ ...c, r: T.contrast(bg, c.hex) })).sort((a, b) => b.r - a.r);
    const name = (pal.find((c) => c.hex.toUpperCase() === bg) || {}).name || bg;
    const m = modal(`<h3>Cores sobre ${esc(name)}</h3>
      <p class="hint">Marque as cores que podem ser aplicadas sobre este fundo. A ordem é sempre do maior para o menor contraste.</p>
      <div class="adm-ffchecks">${opts.map((c) => `<label><input type="checkbox" value="${c.hex.toUpperCase()}"${shown.includes(c.hex.toUpperCase()) ? ' checked' : ''}><i style="background:${c.hex}"></i><span>${esc(c.name)}</span><small${c.r < min ? ' class="low"' : ''}>${c.r.toFixed(1)}:1${c.r < min ? ' · contraste baixo' : ''}</small></label>`).join('')}</div>
      <div class="adm-row"><button type="button" data-reset style="margin-right:auto">Voltar ao automático</button><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const done = (fn) => { commit((d) => { const x = Object.assign({}, d.ffmatrix); fn(x); d.ffmatrix = Object.keys(x).length ? x : null; }); ffPaint(); recolor(); m.remove(); };
    m.querySelector('[data-save]').addEventListener('click', () => done((x) => { x[bg] = [...m.querySelectorAll('input:checked')].map((i) => i.value); }));
    m.querySelector('[data-reset]').addEventListener('click', () => done((x) => { delete x[bg]; }));
  }
  /* altera a lista de amostras: k = 'layouts' (cores por layout) ou o tipo de exemplo ('impacto', 'denso') */
  function ffSet(k, fn) {
    if (k === 'aphl') { const l = fn(T.apHL(D.aphl || null)); commit((d) => { d.aphl = l; }); apPaint(); recolor(); return; }
    if (k === 'layouts') { const l = fn(T.ffLayouts(D.fflayouts || null)); commit((d) => { d.fflayouts = l; }); }
    else { const l = fn(T.ffCombos(k, (D.ffcombos || {})[k])); commit((d) => { d.ffcombos = Object.assign({}, d.ffcombos, { [k]: l }); }); }
    ffPaint(); recolor();
  }
  /* arrastar para reordenar amostras (só dentro da mesma lista) */
  (function ffDrag() {
    let drag = null;
    const listKey = (el) => { const c = el && el.parentElement; return c && (c.dataset.ffList != null ? 'layouts' : c.dataset.apHl != null ? 'aphl' : c.dataset.ffCombos); };
    document.addEventListener('dragstart', (e) => { const it = e.target.closest && e.target.closest('.adm-ffitem[data-ffi]'); if (!it) return; drag = it; it.classList.add('adm-dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', 'ff'); } catch (x) {} });
    document.addEventListener('dragover', (e) => {
      if (!drag) return; const over = e.target.closest && e.target.closest('.adm-ffitem[data-ffi]');
      if (!over || over === drag || over.parentElement !== drag.parentElement) return;
      e.preventDefault(); const r = over.getBoundingClientRect(), after = (e.clientX - r.left) > r.width / 2;
      over.parentElement.insertBefore(drag, after ? over.nextSibling : over);
    });
    document.addEventListener('drop', (e) => { if (drag) e.preventDefault(); });
    document.addEventListener('dragend', () => {
      if (!drag) return; const it = drag; drag = null; it.classList.remove('adm-dragging');
      const k = listKey(it), order = [...it.parentElement.querySelectorAll(':scope > .adm-ffitem[data-ffi]')].map((x) => +x.dataset.ffi);
      if (order.every((v, i) => v === i)) return;
      ffSet(k, (l) => order.map((i) => l[i]));
    });
  })();
  /* exemplo de impacto / mancha densa: cor de fundo, texto, grafismo e cores da composição (só cores da paleta) */
  function ffComboEditor(kind, idx) {
    const list = T.ffCombos(kind, (D.ffcombos || {})[kind]);
    const isNew = idx < 0 || idx >= list.length, pal = T.ffPalette();
    const h0 = (i) => (pal[i] || pal[0] || { hex: '#000000' }).hex;
    const shapes = T.ffShapes();
    const cur = isNew ? { bg: h0(0), figure: h0(1), text: h0(2), shape: shapes[0] || '', colors: [h0(0), h0(1), h0(2)] } : JSON.parse(JSON.stringify(list[idx]));
    const shapeName = (s) => s.split('/').pop().replace(/\.svg$/i, '');
    const sel = (k, h) => `<select data-k="${k}">${pal.map((c) => `<option value="${c.hex}"${c.hex.toUpperCase() === String(h).toUpperCase() ? ' selected' : ''}>${esc(c.name)} · ${c.hex}</option>`).join('')}${pal.some((c) => c.hex.toUpperCase() === String(h).toUpperCase()) ? '' : `<option value="${h}" selected>${h} (fora da paleta)</option>`}</select>`;
    const row = (k, label, h, i) => `<div class="adm-ffrow adm-ffrow2"${i != null ? ` data-i="${i}"` : ''}><i style="background:${h}"></i>${label ? `<span>${label}</span>` : ''}${sel(k, h)}${i != null ? `<button type="button" data-rm title="Remover cor" aria-label="Remover cor"${cur.colors.length < 2 ? ' disabled' : ''}>✕</button>` : ''}</div>`;
    const m = modal(`<h3>${isNew ? 'Nova amostra' : 'Editar amostra'}</h3>
      <div class="lbl" style="margin:0">Grafismo</div><div class="adm-ffshapes" data-shapes></div>
      <div data-main></div>
      <div class="lbl" style="margin:14px 0 0">Cores da composição</div>
      <p class="hint" style="margin:2px 0 0">As cores que aparecem na lateral do exemplo.</p>
      <div data-cols></div>
      <div class="adm-row" style="justify-content:flex-start"><button type="button" data-addc>+ Cor</button></div>
      <div class="adm-row">${isNew ? '' : '<button type="button" data-delc style="margin-right:auto">Remover amostra</button>'}<button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const draw = () => {
      const sh = m.querySelector('[data-shapes]');
      const none = cur.shape === 'none', on = (s) => (s === 'none' ? none : !none && (cur.shape && shapes.includes(cur.shape) ? cur.shape : shapes[0]) === s);
      if (sh) sh.innerHTML = shapes.map((s) => `<button type="button" data-shape="${s}" title="${esc(shapeName(s))}" class="${on(s) ? 'on' : ''}" style="background:${cur.bg}"><span style="background:${cur.figure}; -webkit-mask-image:url('${s}'); mask-image:url('${s}')"></span></button>`).join('') + `<button type="button" data-shape="none" class="adm-ffnone${none ? ' on' : ''}" title="Sem grafismo" style="background:${cur.bg}; color:${cur.text}">sem</button>`;
      m.querySelector('[data-main]').innerHTML = row('bg', 'Fundo', cur.bg) + row('text', 'Texto', cur.text) + (none ? '' : row('figure', 'Grafismo', cur.figure || cur.text));
      m.querySelector('[data-cols]').innerHTML = cur.colors.map((h, i) => row('col', '', h, i)).join('');
    };
    m.addEventListener('change', (e) => {
      const k = e.target.dataset.k; if (!k) return;
      if (k === 'col') cur.colors[+e.target.closest('[data-i]').dataset.i] = e.target.value; else cur[k] = e.target.value;
      draw();
    });
    m.addEventListener('click', (e) => {
      const rm = e.target.closest('[data-rm]'); if (rm) { cur.colors.splice(+rm.closest('[data-i]').dataset.i, 1); draw(); }
      const sp = e.target.closest('[data-shape]'); if (sp) { cur.shape = sp.dataset.shape; if (cur.shape !== 'none' && !cur.figure) cur.figure = cur.text; draw(); }
    });
    m.querySelector('[data-addc]').addEventListener('click', () => { const used = cur.colors.map((h) => h.toUpperCase()); cur.colors.push((pal.find((c) => !used.includes(c.hex.toUpperCase())) || pal[0] || { hex: '#FFFFFF' }).hex); draw(); });
    const put = (next) => { commit((d) => { d.ffcombos = Object.assign({}, d.ffcombos, { [kind]: next }); }); ffPaint(); recolor(); };
    m.querySelector('[data-save]').addEventListener('click', () => { const next = list.slice(); if (isNew) next.push(cur); else next[idx] = cur; put(next); m.remove(); });
    const del = m.querySelector('[data-delc]');
    if (del) del.addEventListener('click', async () => { m.remove(); if (await uiConfirm('Remover esta amostra?')) { const next = list.slice(); next.splice(idx, 1); put(next); } });
    draw();
  }

  /* ---------- editor de cor ---------- */
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgbCmyk = ([r, g, b]) => { const k = 1 - Math.max(r, g, b) / 255; if (k >= 1) return '0, 0, 0, 100'; return [r, g, b].map((x) => Math.round(((1 - x / 255 - k) / (1 - k)) * 100)).concat(Math.round(k * 100)).join(', '); };
  function colorEditor(el) {
    const sw = el.classList.contains('swatch') ? el : el.closest('.swatch');
    const cur = (sw ? sw.querySelector('.copybtn').dataset.copy : el.dataset.copy).toUpperCase();
    const orig = (Object.entries(D.colors).find(([, v]) => v.hex.toUpperCase() === cur) || [cur])[0];
    const prev = D.colors[orig] || {};
    const txt = (sel) => sw && sw.querySelector(sel) ? sw.querySelector(sel).textContent.replace(/^(RGB|CMYK)\s*|\s*⧉$/g, '').trim() : '';
    const btnTxt = (re) => { const b = sw && [...sw.querySelectorAll('.copybtn')].find((x) => re.test(x.textContent)); return b ? b.dataset.copy : ''; };
    const m = modal(`<h3>Editar cor</h3>
      <p class="hint">A nova cor substitui ${orig} em todo o manual: paleta, combinações, exemplos e faixas.</p>
      <div class="adm-row" style="justify-content:flex-start; align-items:center"><input type="color" name="pick" value="${cur.toLowerCase()}" style="width:56px; height:40px; padding:2px"><label style="flex:1">HEX<input name="hex" value="${cur}"></label></div>
      ${sw ? `<label>Nome<input name="name" value="${esc(prev.name ?? txt('.hexname'))}"></label>
      <label>RGB<input name="rgb" value="${esc(prev.rgb ?? btnTxt(/^RGB/))}"></label>
      <label>CMYK<input name="cmyk" value="${esc(prev.cmyk ?? btnTxt(/^CMYK/))}"></label>
      <label>Uso · Pantone<input name="sub" value="${esc(prev.sub ?? txt('.meta .name'))}"></label>` : ''}
      <div class="adm-row"><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    const f = (n) => m.querySelector(`[name="${n}"]`);
    const sync = (hex) => { if (!isHex(hex)) return; f('pick').value = hex.toLowerCase(); if (f('rgb')) { const rgb = hexRgb(hex); f('rgb').value = rgb.join(', '); f('cmyk').value = rgbCmyk(rgb); } };
    f('pick').addEventListener('input', () => { f('hex').value = f('pick').value.toUpperCase(); sync(f('hex').value); });
    f('hex').addEventListener('input', () => sync(f('hex').value.trim()));
    m.querySelector('[data-save]').addEventListener('click', () => {
      const hex = f('hex').value.trim().toUpperCase();
      if (!isHex(hex)) { uiAlert('Use um HEX de 6 dígitos, ex.: #1F3A5F.'); return; }
      const v = { hex }; ['name', 'rgb', 'cmyk', 'sub'].forEach((k) => { if (f(k)) v[k] = f(k).value.trim(); });
      commit((d) => { if (hex === orig.toUpperCase() && !sw) delete d.colors[orig]; else d.colors[orig] = v; });
      location.reload();
    });
  }

  /* ---------- matriz de arquétipos: arrastar pontos, duplo clique renomeia ---------- */
  document.addEventListener('pointerdown', (e) => {
    const dot = e.target.closest('.arqmap .am-dot'); if (!dot) return;
    e.preventDefault();
    const map = dot.closest('.arqmap'), r = map.getBoundingClientRect();
    let moved = false;
    const move = (ev) => {
      moved = true;
      const x = Math.min(98, Math.max(2, ((ev.clientX - r.left) / r.width) * 100));
      const y = Math.min(98, Math.max(2, ((ev.clientY - r.top) / r.height) * 100));
      dot.style.left = x.toFixed(1) + '%'; dot.style.top = y.toFixed(1) + '%';
    };
    const up = () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      if (!moved) return;
      const k = dot.dataset.kp, x = parseFloat(dot.style.left), y = parseFloat(dot.style.top);
      commit((d) => { d.positions[k] = Object.assign({}, d.positions[k], { x, y }); });
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  document.addEventListener('dblclick', async (e) => {
    const dot = e.target.closest('.arqmap .am-dot'); if (!dot) return;
    const v = await uiPrompt('Nome do arquétipo', dot.textContent.trim()); if (v == null) return;
    const i = dot.querySelector('i'); dot.textContent = v; if (i) dot.prepend(i);
    commit((d) => { d.positions[dot.dataset.kp] = Object.assign({}, d.positions[dot.dataset.kp], { label: v }); });
  });

  /* ---------- ações da barra ---------- */
  function ghForm() {
    const g = store.gh;
    const m = modal(`<h3>Publicação no GitHub</h3>
      <p class="hint">O token fica salvo só neste navegador. Crie em GitHub → Settings → Developer settings → Fine-grained tokens, com permissão <b>Contents: Read and write</b> no repositório do manual.</p>
      <label>Repositório (dono/nome)<input name="repo" value="${esc(g.repo || CFG.repo || '')}" placeholder="motora/manual-marca"></label>
      <label>Branch<input name="branch" value="${esc(g.branch || CFG.branch || 'main')}"></label>
      <label>Pasta do manual no repositório (vazio = raiz)<input name="path" value="${esc(g.path ?? CFG.path ?? '')}" placeholder="ex.: aurora/"></label>
      <label>Token<input name="token" type="password" value="${esc(g.token || '')}" placeholder="github_pat_…"></label>
      <div class="adm-row"><button type="button" data-close>Cancelar</button><button type="button" class="pri" data-save>Salvar</button></div>`);
    m.querySelector('[data-save]').addEventListener('click', () => {
      const v = {}; m.querySelectorAll('input').forEach((i) => { v[i.name] = i.value.trim(); });
      if (v.path && !v.path.endsWith('/')) v.path += '/';
      store.gh = v; m.remove(); bar();
    });
  }
  /* erro temporário do GitHub (5xx) ou conflito de versão (409): tenta de novo, com a versão mais recente do arquivo */
  async function gh(path, body, tries = 3) {
    for (let i = 1; ; i++) {
      try { return await gh1(path, body); }
      catch (err) { if (i >= tries || !/GitHub (5\d\d|409)/.test(err.message)) throw err; await new Promise((r) => setTimeout(r, 1500 * i)); }
    }
  }
  async function gh1(path, body) {
    const g = store.gh, url = `https://api.github.com/repos/${g.repo}/contents/${g.path || ''}${path}`;
    const h = { Authorization: `Bearer ${g.token}`, Accept: 'application/vnd.github+json' };
    let sha;
    const cur = await fetch(`${url}?ref=${encodeURIComponent(g.branch || 'main')}`, { headers: h, cache: 'no-store' });
    if (cur.ok) sha = (await cur.json()).sha;
    else if (cur.status !== 404) throw new Error(`GitHub ${cur.status}: verifique repositório e token.`);
    const r = await fetch(url, { method: 'PUT', headers: h, body: JSON.stringify({ message: body.message, content: body.content, branch: g.branch || 'main', sha }) });
    if (!r.ok) {
      const raw = await r.text().catch(() => ''); let msg = ''; try { msg = JSON.parse(raw).message || ''; } catch (e) { msg = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160); }
      console.error('[manual] falha ao gravar', path, r.status, r.headers.get('x-github-request-id'), raw.slice(0, 500));
      throw new Error(`GitHub ${r.status}: ${msg || 'falha ao gravar'} · arquivo ${path} · ${Math.round(body.content.length / 1024)} KB · id ${r.headers.get('x-github-request-id') || '-'}`);
    }
  }
  const b64 = (s) => btoa(unescape(encodeURIComponent(s)));
  async function publish(btn) {
    const g = store.gh;
    if (!g.repo || !g.token) { ghForm(); return; }
    btn.disabled = true; btn.textContent = 'Publicando…';
    try {
      const out = clone(D); let n = 0;
      const up = async (data) => {
        const m = /^data:image\/(\w+);base64,(.+)$/.exec(data); if (!m) return data;
        const ext = m[1] === 'jpeg' ? 'jpg' : m[1].replace('svg+xml', 'svg');
        const path = `assets/uploads/upload-${Date.now()}-${n++}.${ext}`;
        await gh(path, { message: `manual: imagem ${path}`, content: m[2] });
        return path;
      };
      for (const k of Object.keys(out.images)) out.images[k] = await up(out.images[k]);
      for (const sid of Object.keys(out.added)) for (const it of out.added[sid]) { if (it.src) it.src = await up(it.src); if (it.imgs) for (let i = 0; i < it.imgs.length; i++) it.imgs[i] = await up(it.imgs[i]); if (it.html) for (const m of [...it.html.matchAll(/src="(data:image\/[^"]+)"/g)]) it.html = it.html.replace(m[1], await up(m[1])); }
      const file = `/* GERADO PELO MODO EDIÇÃO (engine/admin.js). Não edite à mão: use "Área do administrador". */\nwindow.OVERRIDES = ${JSON.stringify(out, null, 1)};\n`;
      await gh('content/overrides.js', { message: 'manual: atualização pelo modo edição', content: b64(file) });
      store.draft = out; store.hist = [];
      Object.assign(PUB, clone(out)); D = out;
      const rv = btn.closest('.adm-modal'); if (rv) rv.remove();
      modal(`<h3>Publicado</h3><p class="hint">O site atualiza em cerca de 1 minuto. As alterações já estão salvas no repositório.</p><div class="adm-row"><button type="button" class="pri" data-close>Ok</button></div>`);
      bar();
    } catch (err) {
      uiAlert(err.message || 'Falha ao publicar.');
      btn.disabled = false; btn.textContent = 'Publicar';
    }
  }
  B_.addEventListener('click', async (e) => {
    const a = e.target.dataset.adm; if (!a) return;
    if (a === 'undo') { const h = store.hist; const prev = h.pop(); store.hist = h; if (prev) { store.draft = JSON.parse(prev); location.reload(); } }
    if (a === 'discard' && await uiConfirm('Descartar todas as alterações não publicadas?')) { store.draft = null; store.hist = []; location.reload(); }
    if (a === 'restore') {
      const id = currentId(); if (!id || !(await uiConfirm('Voltar esta página à versão original do template? Fica no rascunho até publicar.'))) return;
      commit((d) => {
        Object.keys(d.texts).forEach((k) => { if (k.startsWith(id + '|')) delete d.texts[k]; });
        d.removed = d.removed.filter((k) => !k.startsWith(id + '|'));
        delete d.added[id]; delete d.titles[id]; delete d.subs[id];
        Object.keys(d.dtrees).forEach((k) => { if (k.startsWith(id + '|')) delete d.dtrees[k]; });
        Object.keys(d.positions).forEach((k) => { if (k.startsWith(id + '|')) delete d.positions[k]; });
        document.querySelectorAll(`#panels > .panel[data-id="${id}"] img[data-orig]`).forEach((img) => { delete d.images[img.dataset.orig]; });
      });
      location.reload();
    }
    if (a === 'mods') modsForm();
    if (a === 'import') {
      window.ADM = { commit, apply, modal, uiAlert, get D() { return D; } };
      if (window.DOCIMPORT) window.DOCIMPORT.open();
      else { const sc = document.createElement('script'); sc.src = 'engine/doc-import.js?v=' + Date.now(); sc.onload = () => window.DOCIMPORT && window.DOCIMPORT.open(); sc.onerror = () => uiAlert('Não foi possível carregar engine/doc-import.js.'); document.head.appendChild(sc); }
    }
    if (a === 'gh') ghForm();
    if (a === 'exit') { store.on = false; location.reload(); }
    if (a === 'review') {
      const c = changes();
      const m = modal(`<h3>Revisar alterações</h3>
        <ul class="adm-sum"><li>Textos alterados: <b>${c.texts}</b></li><li>Imagens trocadas: <b>${c.images}</b></li><li>Imagens reenquadradas: <b>${c.frames}</b></li><li>Imagens reordenadas: <b>${c.sort}</b></li><li>Fundos de assinatura alterados: <b>${c.sigbg}</b></li><li>Fundos de quadro alterados: <b>${c.boxbg}</b></li><li>Certo/errado alternados: <b>${c.dd}</b></li><li>Logos ajustados no alinhamento: <b>${c.alignoff}</b></li><li>Redução alterada: <b>${c.reduce ? 'sim' : 'não'}</b></li><li>Grid para layouts alterado: <b>${c.grid ? 'sim' : 'não'}</b></li><li>Aplicação da marca alterada: <b>${c.ap ? 'sim' : 'não'}</b></li><li>Legendas ou tratamentos de foto alterados: <b>${c.caps ? 'sim' : 'não'}</b></li><li>Amostras de figura e fundo alteradas: <b>${c.fflayouts ? 'sim' : 'não'}</b></li><li>Itens removidos ou restaurados: <b>${c.removed}</b></li><li>Blocos adicionados: <b>${c.added}</b></li><li>Árvores de decisão alteradas: <b>${c.trees}</b></li><li>Pontos da matriz movidos: <b>${c.positions}</b></li><li>Cores alteradas: <b>${c.colors}</b></li><li>Módulos do projeto alterados: <b>${c.modules ? 'sim' : 'não'}</b></li></ul>
        <p class="hint">Publicar grava as alterações no repositório${store.gh.repo ? ` <b>${esc(store.gh.repo)}</b>` : ''} e elas ficam visíveis para todos.</p>
        <div class="adm-row"><button type="button" data-close>Continuar editando</button><button type="button" class="pri" data-pub>Publicar</button></div>`);
      m.querySelector('[data-pub]').addEventListener('click', (ev) => publish(ev.target));
    }
  });
})();
