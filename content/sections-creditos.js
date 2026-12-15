/* ============================================================
   CONTEÚDO · Créditos / contatos (dados em brand.js → agency)
   ============================================================ */
(function () {
  const T = window.T, B = window.BRAND, A = B.agency || {};
  window.CREDITOS_SECTIONS = [
    {
      id: 'creditos', part: 'creditos', label: 'Créditos', group: 'Créditos',
      crumb: 'Recursos', title: 'Créditos',
      sub: 'Autoria deste manual e contatos.',
      info: { what: 'Quem desenvolveu a estratégia e a identidade visual da marca, e como entrar em contato.', why: `Em caso de dúvida sobre o uso da marca ou se precisar produzir novos materiais, fale com ${A.name || 'a agência'}${A.email ? ` (${A.email})` : ''}.` },
      render: () => {
        /* logo da agência: brand.js → agency.logo = { branco, preto }. Usa o branco em manual de fundo escuro e o preto em fundo claro.
           White label: troque os arquivos em assets/agencia/ ou deixe agency.logo vazio para ocultar. */
        const L = A.logo || {}, paper = (B.ui || {}).paper || '#FFFFFF', dark = T.contrast(paper, '#FFFFFF') > T.contrast(paper, '#000000');
        const src = dark ? (L.branco || L.preto) : (L.preto || L.branco), site = (A.contacts || []).find((c) => /^(https?:\/\/|www\.)/i.test(c));
        const logo = src ? `<img class="cr-logo" src="${src}" alt="${A.name || 'agência'}" onerror="this.remove()">` : '';
        return `<div class="box flow cr-box">
        ${logo ? (site ? `<a class="cr-logo-link" href="${/^https?:/i.test(site) ? site : 'https://' + site}" target="_blank" rel="noopener">${logo}</a>` : logo) : ''}
        ${T.body(`A estratégia de marca e a identidade visual apresentadas neste manual foram desenvolvidas por ${A.name} em ${A.date}.`)}
        ${T.chips(A.contacts || [])}
        <div class="hint cr-upd">Última atualização em <b data-last-update>…</b></div>
      </div>`;
      },
    },
  ];
})();
