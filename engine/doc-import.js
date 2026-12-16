/* ============================================================
   MOTOR · Importar textos do doc (modo edição)
   Cola o texto de um Google Doc (Posicionamento ou Expressão visual)
   e distribui cada trecho no lugar certo do manual, como RASCUNHO.
   Regras do doc: ver modelos/doc-posicionamento.txt e modelos/doc-expressao-visual.txt.
   - Títulos numerados ("05. Pilares") = uma seção do manual.
   - Linha curta seguida de parágrafo, ou terminada em ":" = subtítulo (vira o bloco com esse rótulo).
   - "O que é esse texto?" / "Para que serve?", marcas como "Finalizado (rodada 2)" e comentários [a] são ignorados.
   Carregado sob demanda pelo admin.js. Sem nenhuma referência a marca.
   ============================================================ */
(function () {
  const A = window.ADM; if (!A) return;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  /* texto do rótulo sem o "i" de ajuda (.info) */
  const own = (el) => { const c = el.cloneNode(true); c.querySelectorAll('.info, .badge').forEach((x) => x.remove()); return c.textContent; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* título do doc → id da seção (por tipo de doc). Primeiro alias que aparecer no título vence. */
  const MAP = {
    pos: [
      ['pos-posicionamento', ['proposito', 'big idea', 'proposta de valor', 'posicionamento']],
      ['pos-quemsomos', ['quem somos', 'slogan', 'tagline']],
      ['pos-pilares', ['pilares', 'pilar']],
      ['pos-cliente', ['cliente ideal', 'cliente']],
      ['pos-arquitetura', ['arquitetura de marca', 'portfolio de marcas']],
      ['pos-arvore', ['arvore de decisao', 'novos nomes']],
      ['pos-portfolio', ['o que fazemos', 'portfolio', 'produtos e servicos']],
      ['pos-cultura', ['nossa cultura', 'cultura', 'missao']],
      ['pos-historia', ['historia']],
      ['pos-valores', ['valores']],
      ['pos-dresscode', ['dress code']],
      ['pos-arquetipos', ['arquetipo']],
      ['pos-persona', ['persona']],
      ['pos-tomdevoz', ['tom de voz', 'glossario']],
      ['pos-exemplos', ['exemplos e situacoes', 'situacoes', 'linguagem digital']],
      ['pos-imagens', ['uso de imagens', 'direcao de imagens', 'imagens']],
      ['pos-manifesto', ['manifesto']],
      ['pos-produto', ['caracteristicas', 'produto']],
      ['pos-atendimento', ['atendimento']],
      ['pos-arquitetura-espaco', ['arquitetonico', 'arquitetura e ambientes', 'espacos']],
      ['pos-territorio', ['territorio']],
    ],
    vis: [
      ['conceito', ['conceito']],
      ['assinaturas', ['assinaturas', 'assinatura']],
      ['grid-marca', ['grid e arejamento', 'arejamento', 'grid de construcao']],
      ['usos-indevidos', ['usos indevidos', 'uso indevido']],
      ['alinhamento', ['alinhamento']],
      ['reducao', ['reducao', 'tamanho minimo']],
      ['paleta', ['paleta', 'cores']],
      ['figura-fundo', ['figura e fundo']],
      ['aplicacao-cor', ['aplicacao da marca', 'aplicacao de cor']],
      ['tipografia', ['tipografia']],
      ['elementos-editoriais', ['elementos graficos', 'grafismos']],
      ['imagens', ['uso de imagens', 'imagens', 'tratamento']],
      ['grid-layout', ['grid para layouts', 'grid modular', 'grid de layout', 'grid', 'aplicacao em layouts']],
      ['exemplos', ['exemplos']],
    ],
  };
  const PARTS = ['sumario', 'estrategia', 'identidade da marca', 'recursos', 'posicionamento', 'identidade de marca', 'identidade', 'estrutura', 'cultura', 'cultura corporativa', 'personalidade', 'experiencia', 'expressao visual', 'construcao', 'cores', 'elementos', 'layouts', 'textos brandbook posicionamento'];
  /* rótulos do doc que equivalem a rótulos do manual */
  const LABEL_ALIAS = { 'palavras a evitar': 'palavras que evitamos', 'solucao de problemas': 'problemas', 'nosso proposito': 'nosso proposito', 'a voz da marca e': '', 'a voz da marca nao e': '', 'exemplos': '' };
  const GENERIC = /^(\d+\s*[.·]\s*)?(pilar|valor|traco evitado|traco|territorio|arquetipo|qualidade|produto servico|composicao|elemento|filtro)\s*\d+$/;

  function parse(text, kind) {
    let t = String(text).replace(/\r/g, '');
    const cm = t.search(/^\s*\[[a-z]\]\S/m); if (cm > 0) t = t.slice(0, cm);
    const lines = t.split('\n').map((l) => l.replace(/\[[a-z]\]/g, '').replace(/[\u200b\t]+/g, ' ').trim());
    const secs = []; let sec = null, skip = false;
    const isHead = (l) => /^\d{1,2}\s*[.)]\s+\S/.test(l);
    for (let i = 0; i < lines.length; i++) {
      let l = lines[i];
      if (!l) { skip = false; continue; }
      if (/^(_{3,}|[—–-]{3,}.*)$/.test(l)) continue;
      if (/^(o que e esse texto|para que serve)/.test(norm(l))) { skip = true; continue; }
      if (/^(como preencher|dica|atencao|painel|arquivo)\b/.test(norm(l))) continue;
      if (skip) continue;
      if (isHead(l)) {
        const title = l.replace(/^\d{1,2}\s*[.)]\s+/, '').replace(/\s+(finalizado|aprovado|em revisao|em revisão|revisado|rodada).*$/i, '').trim();
        sec = { title, blocks: [{ title: null, paras: [] }] }; secs.push(sec); continue;
      }
      if (PARTS.includes(norm(l)) && l === l.toUpperCase()) continue;
      if (!sec) continue;
      const next = lines.slice(i + 1).find((x) => x) || '';
      const isList = /^[—–\-•·]\s*/.test(l);
      const isPair = /^[❌✅✔✖]/.test(l);
      const caps = l.length < 60 && l === l.toUpperCase() && /[A-ZÀ-Ý]/.test(l);
      const colon = /:$/.test(l) && l.length < 70;
      const nextList = /^[—–\-•·]/.test(next);
      const short = !isList && !isPair && l.length <= 70 && (next.length > 70 || (nextList && !/[.!?…]$/.test(l))) && !/[.!?…"”;]$/.test(l);
      if (caps || colon || (short && !/^["“]/.test(l))) { sec.blocks.push({ title: l.replace(/:$/, '').trim(), paras: [] }); continue; }
      const pm = isPair ? (/^[✅✔]/.test(l) ? '\u0001' : '\u0002') : '';
      const p = pm + l.replace(/^[—–\-•·]\s*/, '').replace(/^[❌✅✔✖]\s*/, '').replace(/^["“]\s*|\s*["”]$/g, '').trim();
      if (p) sec.blocks[sec.blocks.length - 1].paras.push(p);
    }
    secs.forEach((s) => { s.blocks = s.blocks.filter((b) => b.paras.length || b.title); s.id = mapId(s.title, kind); });
    /* o sumário repete os títulos sem conteúdo: fica a última ocorrência com conteúdo */
    const byId = {};
    secs.forEach((s) => { const n = s.blocks.reduce((a, b) => a + b.paras.length, 0); if (!n) return; const k = s.id || 'x:' + s.title; (byId[k] = byId[k] || []).push(s); });
    return Object.values(byId).map((list) => list.length === 1 ? list[0] : { id: list[0].id, title: list.map((x) => x.title).join(' + '), blocks: list.flatMap((x) => x.blocks) });
  }
  function mapId(title, kind) {
    const n = norm(title), avail = new Set((window.MODULES ? window.MODULES.sections() : []).map((s) => s.id));
    for (const [id, al] of MAP[kind]) if (avail.has(id) && al.some((a) => n.includes(a))) return id;
    const s = (window.MODULES ? window.MODULES.sections() : []).find((x) => x.part === kind && (norm(x.label) === n || n.includes(norm(x.label))));
    return s ? s.id : null;
  }

  /* ---------- distribui no DOM da página (gera chaves do rascunho) ---------- */
  const hasTodo = (el) => /\[preencher/i.test(el.textContent);
  function plan(sec, kind, used) {
    const panel = document.querySelector(`#panels > .panel[data-id="${sec.id}"]`);
    const out = { texts: {}, caps: {}, added: [], sub: null, filled: 0, extra: 0, notes: [] };
    if (!panel) return out;
    const all = [...panel.querySelectorAll('[data-kt]')].filter((el) => !el.closest('.adm-added'));
    const labels = all.filter((el) => el.classList.contains('lbl') || el.classList.contains('dd-t') || el.classList.contains('acc-t') || el.classList.contains('sb-lbl'));
    const tags = all.filter((el) => el.classList.contains('part-tag'));
    /* cursor: rótulos genéricos (Pilar 1, Qualidade 2, Traço evitado 1…) são preenchidos depois do último rótulo usado */
    let cursor = -1, cur = null;
    const after = (el) => all.indexOf(el) > cursor;
    const free = (el) => !used.has(el.dataset.kt);
    const put = (el, html) => { out.texts[el.dataset.kt] = html; used.add(el.dataset.kt); out.filled++; };
    /* linhas ✅/❌: vão para o próximo quadro "correto"/"evite" livre (frase de exemplo ou legenda da imagem) */
    const placeMarked = (scope, paras) => {
      const rest = [];
      paras.forEach((p) => {
        const m = p[0]; if (m !== '\u0001' && m !== '\u0002') { rest.push(p); return; }
        const t = p.slice(1), dds = [...scope.querySelectorAll(m === '\u0001' ? '.dd.ok' : '.dd.no')].filter((d) => scope !== panel || all.indexOf(d.querySelector('[data-kt]')) > cursor);
        for (const d of dds) {
          const q = d.querySelector('.quote[data-kt]');
          if (q) { if (free(q)) { put(q, `"${esc(t)}"`); return; } continue; }
          const c = d.querySelector('[data-cap]');
          if (c && !(c.dataset.cap in out.caps)) { out.caps[c.dataset.cap] = esc(t); out.filled++; return; }
        }
        rest.push(t);
      });
      return rest;
    };
    const fillBox = (box, paras, labelEl) => {
      paras = placeMarked(box, paras); if (!paras.length) return [];
      /* lista de palavras ("a, b, c") em etiquetas */
      const chips = [...box.querySelectorAll('.chip[data-kt]')].filter(free);
      if (chips.length && paras.length === 1 && /[,;]/.test(paras[0])) {
        const ws = paras[0].split(/\s*[,;]\s*/).map((w) => w.replace(/[.]$/, '').trim()).filter(Boolean);
        ws.slice(0, chips.length).forEach((w, i) => put(chips[i], esc(w)));
        if (ws.length > chips.length) out.notes.push(`${ws.length - chips.length} palavra(s) não couberam em “${own(labelEl || box).trim().slice(0, 40)}”: ${ws.slice(chips.length).join(', ')}. Adicione no modo edição.`);
        return [];
      }
      let slots = [...box.querySelectorAll('[data-kt]')].filter((el) => !el.hasAttribute('data-cap') && el !== labelEl && !el.classList.contains('lbl') && !el.classList.contains('acc-t') && !el.classList.contains('dd-t') && free(el) && !el.closest('.adm-added'));
      /* só o trecho entre este rótulo e o próximo (caixas com vários rótulos) */
      if (labelEl && labelEl.classList.contains('lbl')) {
        const i0 = all.indexOf(labelEl), nx = labels.find((el) => all.indexOf(el) > i0 && !el.classList.contains('dd-t')), i1 = nx ? all.indexOf(nx) : Infinity;
        const sub = slots.filter((el) => { const i = all.indexOf(el); return i > i0 && i < i1; });
        if (sub.length) slots = sub;
      }
      const todo = slots.filter(hasTodo); if (todo.length) slots = todo;
      /* legendas de imagem livres (fora dos quadros ✓/✕) recebem as linhas que sobrarem */
      const caps = [...box.querySelectorAll('[data-cap]')].filter((c) => !c.closest('.dd') && !(c.dataset.cap in out.caps));
      if (caps.length && paras.length > slots.length) {
        const extra = paras.splice(slots.length, Math.min(caps.length, paras.length - slots.length));
        extra.forEach((t, i) => { out.caps[caps[i].dataset.cap] = esc(t); out.filled++; });
      }
      if (!slots.length) return paras;
      paras.forEach((p, i) => { if (i < slots.length - 1 || i === paras.length - 1 || slots.length === 1) {} });
      const n = Math.min(slots.length, paras.length);
      for (let i = 0; i < n; i++) { const h = i === n - 1 ? paras.slice(i).map(esc).join('<br><br>') : esc(paras[i]); put(slots[i], slots[i].classList.contains('ap-note') ? `<b>IMPORTANTE!</b> ${h}` : h); }
      return [];
    };
    const boxOf = (lb) => lb.closest('.acc, .box, .dd, .card, figure') || lb.parentElement;
    const slotOK = (el) => free(el) && hasTodo(el) && !el.classList.contains('lbl') && !el.classList.contains('part-tag');
    sec.blocks.forEach((b, bi) => {
      if (b.title) {
        /* subtítulo que é uma etiqueta da página ("A voz NÃO é"): só move o cursor */
        const tg = tags.find((el) => { const t = norm(own(el)), k = norm(b.title); return t.length > 3 && (t === k || (t.includes(k) && k.length > 6) || (k.includes(t))); });
        if (tg && !/^perfil/.test(norm(b.title))) { cursor = all.indexOf(tg); cur = null; if (!b.paras.length) return; }
      }
      if (!b.paras.length) {
        /* subtítulo sem texto que é um rótulo da página ("Arejamento"): move o cursor para ele */
        const k = b.title && norm(b.title), l2 = k && labels.find((el) => norm(own(el)) === k && after(el));
        if (l2) { cursor = all.indexOf(l2); cur = null; }
        return;
      }
      if (!b.title) b = { title: null, paras: placeMarked(panel, b.paras) };
      /* perfil do cliente (etiqueta "Primário · idade") */
      if (b.title && /^perfil/.test(norm(b.title))) {
        const tg = tags.find((el) => free(el) && hasTodo(el));
        if (tg) {
          const pre = (tg.textContent.match(/^[^·]*·\s*/) || [''])[0]; put(tg, esc(pre + b.paras[0])); cursor = all.indexOf(tg);
          const rest = b.paras.slice(1), slots = all.filter((el) => slotOK(el) && after(el) && !el.closest('.box:not(.ed)'));
          const n = Math.min(slots.length, rest.length);
          for (let i = 0; i < n; i++) put(slots[i], i === n - 1 ? rest.slice(i).map(esc).join('<br><br>') : esc(rest[i]));
          if (n) cursor = all.indexOf(slots[n - 1]);
        }
        else { out.added.push(`<p><b>${esc(b.title)}</b><br>${b.paras.map(esc).join('<br><br>')}</p>`); out.extra++; }
        return;
      }
      if (!b.title && /slogan|tagline/.test(norm(sec.title)) && bi === 0) { out.notes.push('Slogan e tagline: atualize em Dados da marca (painel).'); return; }
      if (b.title && b.paras.length <= 1 && /slogan|tagline|company|companhia/.test(norm(b.title + ' ' + b.paras.join(' '))) && !/quem somos/.test(norm(b.title))) { out.notes.push('Slogan e tagline: atualize em Dados da marca (painel).'); return; }
      if (!b.title) {
        if (kind === 'vis' && bi === 0 && out.sub == null) {
          /* texto padrão mantido no doc: não grava, para a descrição continuar acompanhando o nome da marca e as fontes */
          const ds = (window.VIS_SECTIONS || []).find((x) => x.id === sec.id), same = !!(ds && ds.sub && norm(ds.sub) === norm(b.paras[0]));
          out.sub = same ? null : esc(b.paras[0]); if (same) out.notes.push('descrição da página mantida (texto padrão)'); b = { title: null, paras: b.paras.slice(1) }; if (!b.paras.length) return; }
        const slots = all.filter((el) => slotOK(el) && after(el));
        const n = Math.min(slots.length, b.paras.length);
        for (let i = 0; i < n; i++) put(slots[i], i === n - 1 ? b.paras.slice(i).map(esc).join('<br><br>') : esc(b.paras[i]));
        if (n) cursor = all.indexOf(slots[n - 1]);
        if (b.paras.length > n && !n) { out.added.push(`<p>${b.paras.map(esc).join('<br><br>')}</p>`); out.extra++; }
        return;
      }
      let key = norm(b.title); if (LABEL_ALIAS[key] === '') key = null; else if (LABEL_ALIAS[key]) key = LABEL_ALIAS[key];
      /* "Exemplos" (sem rótulo próprio) dentro do último item aberto: preenche ali */
      if (!key && cur) { const rest = fillBox(cur, b.paras.slice(), null); if (rest.length) { out.added.push(`<p><b>${esc(b.title)}</b><br>${rest.map(esc).join('<br><br>')}</p>`); out.extra++; } return; }
      if (key && /melhor solucao/.test(key)) key = 'melhor solucao';
      const exact = (el) => free(el) && norm(own(el)) === key;
      const near = (el) => free(el) && key.length > 3 && (norm(own(el)).includes(key) || key.includes(norm(own(el)))) && norm(own(el)).length > 3;
      let lb = key && (labels.find((el) => exact(el) && after(el)) || labels.find(exact) || labels.find((el) => near(el) && after(el)) || labels.find(near));
      if (!lb) {
        lb = labels.find((el) => free(el) && after(el) && GENERIC.test(norm(own(el)))) || labels.find((el) => free(el) && GENERIC.test(norm(own(el))));
        if (lb) {
          const orig = own(lb).trim(), pre = (orig.match(/^\s*\d+\s*[.·]\s*/) || [''])[0];
          /* o mesmo rótulo genérico pode aparecer mais de uma vez (visão geral + detalhe): renomeia todos e preenche o que tem campos */
          const twins = labels.filter((el) => free(el) && own(el).trim() === orig && all.indexOf(el) >= all.indexOf(lb));
          twins.forEach((el) => { put(el, esc(pre + b.title)); out.filled--; });
          lb = twins.find((el) => [...boxOf(el).querySelectorAll('[data-kt]')].some((x) => free(x) && hasTodo(x))) || lb;
          /* o mesmo nome repetido numa lista de etiquetas (ex.: Territórios) */
          const chip = all.find((el) => el.classList.contains('chip') && free(el) && own(el).trim() === orig); if (chip) { put(chip, esc(b.title)); out.filled--; }
        }
      }
      if (lb) { used.add(lb.dataset.kt); cursor = all.indexOf(lb); cur = boxOf(lb); const rest = fillBox(boxOf(lb), b.paras.slice(), lb); if (rest.length) { out.added.push(`<p><b>${esc(b.title)}</b><br>${rest.map(esc).join('<br><br>')}</p>`); out.extra++; } return; }
      b = { title: b.title, paras: placeMarked(panel, b.paras) };
      const slots = all.filter((el) => slotOK(el) && after(el));
      if (slots.length) {
        const ps = b.paras.map(esc);
        if (slots[0].classList.contains('ap-note')) ps[0] = `<b>IMPORTANTE!</b> ${ps[0]}`; else if (key) ps[0] = `<b>${esc(b.title)}</b><br>${ps[0]}`;
        const n = Math.min(slots.length, ps.length);
        for (let i = 0; i < n; i++) put(slots[i], i === n - 1 ? ps.slice(i).join('<br><br>') : ps[i]);
        return;
      }
      out.added.push(`<p><b>${esc(b.title)}</b><br>${b.paras.map(esc).join('<br><br>')}</p>`); out.extra++;
    });
    return out;
  }

  function open() {
    const m = A.modal(`<h3>Importar textos do doc</h3>
      <p class="hint">Cole o texto inteiro do Google Doc (Arquivo → Baixar → Texto simples, ou selecione tudo e copie). Os textos entram como rascunho: confira em cada página e publique.</p>
      <div class="adm-row" style="justify-content:flex-start; gap:16px">
        <label class="chk"><input type="radio" name="dk" value="pos" checked> Doc de Posicionamento</label>
        <label class="chk"><input type="radio" name="dk" value="vis"> Doc de Expressão visual</label>
      </div>
      <textarea class="adm-imp" placeholder="Cole aqui o conteúdo do doc…"></textarea>
      <div class="adm-imp-out"></div>
      <div class="adm-row"><button type="button" data-close>Cancelar</button><button type="button" data-an>Analisar</button><button type="button" class="pri" data-ap disabled>Aplicar ao rascunho</button></div>`);
    let result = null;
    /* bloco cujo rótulo só existe em outra página do mesmo doc (ex.: "Emojis" dentro de Tom de voz) muda de página */
    const route = (secs, kind) => {
      const lab = {};
      document.querySelectorAll('#panels > .panel').forEach((p) => p.querySelectorAll('.lbl, .dd-t, .acc-t, .sb-lbl').forEach((el) => { (lab[norm(own(el))] = lab[norm(own(el))] || []).push(p.dataset.id); }));
      const ids = new Set(secs.map((x) => x.id).filter(Boolean)), extra = {};
      secs.forEach((sec) => {
        if (!sec.id) return;
        sec.blocks = sec.blocks.filter((b) => {
          if (!b.title) return true;
          let k = norm(b.title); if (LABEL_ALIAS[k]) k = LABEL_ALIAS[k];
          const where = lab[k] || [];
          if (!where.length || where.includes(sec.id)) return true;
          const to = where.find((id) => (window.MODULES.sections().find((x) => x.id === id) || {}).part === kind);
          if (!to) return true;
          (extra[to] = extra[to] || []).push(b); return false;
        });
      });
      Object.entries(extra).forEach(([id, bl]) => { const t = secs.find((x) => x.id === id); if (t) t.blocks.push(...bl); else secs.push({ id, title: '(blocos de outra seção do doc)', blocks: bl }); });
      return secs;
    };
    const kind = () => m.querySelector('[name=dk]:checked').value;
    m.querySelector('[data-an]').addEventListener('click', () => {
      const secs = route(parse(m.querySelector('.adm-imp').value, kind()), kind());
      const used = new Set(), names = Object.fromEntries((window.MODULES ? window.MODULES.sections() : []).map((s) => [s.id, s.label]));
      result = secs.map((s) => ({ s, p: s.id ? plan(s, kind(), used) : null }));
      const ok = result.filter((r) => r.p), miss = result.filter((r) => !r.p);
      m.querySelector('.adm-imp-out').innerHTML = !result.length ? '<p class="hint">Não encontrei títulos numerados (ex.: “05. Pilares”). Confira o modelo do doc.</p>' : `
        <ul class="adm-imp-list">${ok.map((r, i) => `<li><label class="chk"><input type="checkbox" data-i="${result.indexOf(r)}" checked> <b>${esc(names[r.s.id] || r.s.id)}</b> ← “${esc(r.s.title)}”</label>
          <span class="hint" style="margin:0">${r.p.filled} campo(s) preenchido(s)${r.p.sub ? ' · descrição da página' : ''}${r.p.extra ? ` · ${r.p.extra} bloco(s) novo(s) no fim da página` : ''}${r.p.notes.length ? ` · ${esc([...new Set(r.p.notes)].join(' '))}` : ''}</span></li>`).join('')}</ul>
        ${miss.length ? `<p class="hint" style="color:var(--no)">Sem página correspondente (não serão importados): ${miss.map((r) => `“${esc(r.s.title)}”`).join(', ')}</p>` : ''}`;
      m.querySelector('[data-ap]').disabled = !ok.length;
    });
    m.querySelector('[data-ap]').addEventListener('click', () => {
      const pick = [...m.querySelectorAll('.adm-imp-list input:checked')].map((x) => result[+x.dataset.i]);
      A.commit((d) => {
        pick.forEach(({ s, p }) => {
          Object.assign(d.texts, p.texts); d.caps = Object.assign(d.caps || {}, p.caps);
          if (p.sub != null) d.subs[s.id] = p.sub;
          if (p.added.length) { d.added[s.id] = d.added[s.id] || []; p.added.forEach((html, i) => d.added[s.id].push({ id: 'imp' + Date.now().toString(36) + i, type: 'text', html })); }
        });
      });
      A.apply(); m.remove();
      A.uiAlert(`Textos importados em ${pick.length} página(s). Confira cada página (os campos sem correspondência continuam com [preencher]) e clique em “Revisar e publicar”.`);
    });
  }
  window.DOCIMPORT = { open, parse };
})();
