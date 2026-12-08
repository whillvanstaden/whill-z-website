const RecoveryDirectory = (() => {
  const normalise = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  function safeUrl(value) {
    try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null; }
    catch { return null; }
  }
  function telephone(value) {
    const number = String(value ?? '').replace(/[\s().-]/g, '');
    return /^\+?\d{3,15}$/.test(number) ? 'tel:' + number : null;
  }
  function email(value) { return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(String(value ?? '')) ? 'mailto:' + value : null; }
  function validate(data) {
    if (data?.schemaVersion !== 1 || !Array.isArray(data.categories) || !Array.isArray(data.organisations)) throw new Error('Invalid directory data');
    const ids = new Set();
    for (const category of data.categories) {
      if (typeof category.id !== 'string' || typeof category.name !== 'string' || ids.has(category.id)) throw new Error('Invalid category');
      ids.add(category.id);
    }
    for (const item of data.organisations) {
      if (!item.id || typeof item.name !== 'string' || !ids.has(item.categoryId)) throw new Error('Invalid organisation');
      for (const field of ['phones', 'emails']) if (item[field] != null && !Array.isArray(item[field])) throw new Error('Invalid contact list');
    }
    return data;
  }
  function buildView(data, query = '', selected = '', location = '') {
    const words = normalise(query).split(/\s+/).filter(Boolean);
    return data.categories.filter(category => !selected || category.id === selected).map(category => {
      const organisations = data.organisations.filter(item => item.categoryId === category.id && (!location || (item.location || 'Location not supplied') === location)).filter(item => {
        const text = normalise([item.name, item.location, category.name].join(' '));
        return words.every(word => text.includes(word));
      });
      return { category, organisations };
    });
  }
  return { normalise, safeUrl, telephone, email, validate, buildView };
})();
if (typeof module !== 'undefined') module.exports = RecoveryDirectory;
if (typeof document !== 'undefined') (async () => {
  const status = document.getElementById('directory-status');
  const results = document.getElementById('directory-results');
  const query = document.getElementById('directory-query');
  const category = document.getElementById('directory-category');
  const location = document.getElementById('directory-location');
  const clear = document.getElementById('directory-clear');
  const review = document.getElementById('directory-review');
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function link(text, href, external = false) {
    if (!href) return element('span', text);
    const node = element('a', text); node.href = href;
    if (external) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
    return node;
  }
  function card(item) {
    const article = element('article', null, 'resource-card');
    article.append(element('h3', item.name));
    const list = element('dl');
    function row(label, nodes) {
      if (!nodes.length) return;
      list.append(element('dt', label));
      const value = element('dd');
      nodes.forEach((node, index) => { if (index) value.append(element('br')); value.append(node); });
      list.append(value);
    }
    if (item.location) row('Location', [element('span', item.location)]);
    row('Telephone', (item.phones || []).map(phone => link(phone, RecoveryDirectory.telephone(phone))));
    row('Email', (item.emails || []).map(address => link(address, RecoveryDirectory.email(address))));
    if (item.meetings) row('Meetings', [element('span', item.meetings)]);
    if (item.costEligibility) row('Costs / eligibility', [element('span', item.costEligibility)]);
    if (item.website && RecoveryDirectory.safeUrl(item.website)) row('Website', [link('Official website ↗', RecoveryDirectory.safeUrl(item.website), true)]);
    if (item.contactForm && RecoveryDirectory.safeUrl(item.contactForm)) row('Contact form', [link('Contact the organisation ↗', RecoveryDirectory.safeUrl(item.contactForm), true)]);
    if (item.whatsappConfirmed === true && /^\+?\d{8,15}$/.test(String(item.whatsapp || '').replace(/\s/g, ''))) {
      row('WhatsApp', [link('WhatsApp ' + item.whatsapp, 'https://wa.me/' + item.whatsapp.replace(/\D/g, ''), true)]);
    }
    article.append(list);
    if (item.notes) article.append(element('p', item.notes, 'small-note'));
    if (item.reviewedAt && /^\d{4}-\d{2}-\d{2}$/.test(item.reviewedAt)) {
      const note = element('p', 'Last reviewed: ' + item.reviewedAt + '. ' + (item.reviewMethod || 'Review method not specified.'), 'small-note');
      if (item.sourceUrl && RecoveryDirectory.safeUrl(item.sourceUrl)) { note.append(' ', link('Source ↗', RecoveryDirectory.safeUrl(item.sourceUrl), true)); }
      article.append(note);
    }
    return article;
  }
  try {
    const response = await fetch('../data/recovery-resources.json');
    if (!response.ok) throw new Error('Directory unavailable');
    const data = RecoveryDirectory.validate(await response.json());
    for (const item of data.categories) { const option = element('option', item.name); option.value = item.id; category.append(option); }
    [...new Set(data.organisations.map(item => item.location || 'Location not supplied'))].sort().forEach(place => { const option = element('option', place); option.value = place; location.append(option); });
    [query, category, location, clear].forEach(control => { control.disabled = false; });
    review.textContent = data.lastReviewed && /^\d{4}-\d{2}-\d{2}$/.test(data.lastReviewed)
      ? 'Directory information last reviewed: ' + data.lastReviewed + '. Reviewed against the supplied directory; most contacts await independent confirmation. Review methods are recorded with individual entries.'
      : 'Directory contact review pending: the source directory has not yet been supplied.';
    function render() {
      const groups = RecoveryDirectory.buildView(data, query.value, category.value, location.value);
      const count = groups.reduce((sum, group) => sum + group.organisations.length, 0);
      const filtered = Boolean(query.value.trim() || category.value || location.value);
      status.textContent = data.sourceStatus === 'awaiting-source'
        ? 'Organisation listings are awaiting the supplied recovery contact directory.'
        : count + (count === 1 ? ' organisation found.' : ' organisations found.');
      results.replaceChildren();
      if (!count && filtered) results.append(element('p', 'No organisations match these filters. Try another name, location or category.', 'empty-category'));
      for (const group of groups) {
        if (filtered && !group.organisations.length) continue;
        const details = element('details', null, 'resource-category');
        details.open = filtered;
        const summary = element('summary', group.category.name);
        summary.append(element('span', '(' + group.organisations.length + ')', 'category-count'));
        details.append(summary, element('p', group.category.description, 'category-description'));
        if (group.organisations.length) group.organisations.forEach(item => details.append(card(item)));
        else details.append(element('p', 'No organisation listings have been added to this category yet.', 'empty-category'));
        results.append(details);
      }
    }
    document.getElementById('directory-controls').addEventListener('submit', event => event.preventDefault());
    query.addEventListener('input', render); category.addEventListener('change', render); location.addEventListener('change', render);
    clear.addEventListener('click', () => { query.value = ''; category.value = ''; location.value = ''; render(); query.focus(); });
    render();
  } catch {
    status.textContent = 'The recovery directory could not be loaded. Please try again later. For urgent help, use the contacts below.';
  }
})();
