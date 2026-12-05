/* Site settings: put your monitored contact email here (one place, used on Contact and Privacy pages). */
const SITE_EMAIL = 'technosoftwareguides@gmail.com';

(() => {
  // Contact email
  document.querySelectorAll('[data-email-link]').forEach(el => {
    if (SITE_EMAIL) { const a = document.createElement('a'); a.href = 'mailto:' + SITE_EMAIL; a.textContent = SITE_EMAIL; el.replaceWith(a); }
  });
  document.querySelectorAll('[data-email-missing]').forEach(el => { el.hidden = !!SITE_EMAIL; });

  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle'), links = document.querySelector('.nav-links');
  if (toggle && links) {
    const setOpen = o => { links.classList.toggle('open', o); toggle.setAttribute('aria-expanded', String(o)); toggle.querySelector('.label').textContent = o ? 'Close' : 'Menu'; };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { setOpen(false); toggle.focus(); } });
  }
  // Table of contents: collapsed on phones, open on wide screens
  const toc = document.querySelector('details.toc');
  if (toc && window.matchMedia) toc.open = window.matchMedia('(min-width: 900px)').matches;

  // Search + filters
  const search = document.querySelector('#article-search'), clear = document.querySelector('.search-clear');
  const filters = [...document.querySelectorAll('.filter-btn')], cards = [...document.querySelectorAll('.article-card')];
  const empty = document.querySelector('.empty-state'), count = document.querySelector('.result-count'), clearAll = document.querySelector('[data-clear-all]');
  let active = 'all';
  function apply() {
    if (!cards.length) return;
    const q = (search ? search.value : '').trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach(c => {
      const ok = (active === 'all' || c.dataset.category === active) && words.every(w => c.dataset.search.includes(w));
      c.hidden = !ok; if (ok) shown++;
    });
    const label = active === 'all' ? '' : ' in ' + (filters.find(b => b.dataset.filter === active).firstChild.textContent.trim());
    if (count) count.textContent = shown === 0 ? 'No tutorials found' : 'Showing ' + shown + ' of ' + cards.length + ' tutorials' + label + (q ? ' for “' + q + '”' : '');
    if (empty) empty.classList.toggle('show', shown === 0);
    if (clear) clear.hidden = !q;
    if (clearAll) clearAll.hidden = !(q || active !== 'all');
  }
  function setFilter(v) {
    const b = filters.find(x => x.dataset.filter === v) || filters[0]; if (!b) return;
    filters.forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
    b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); active = b.dataset.filter; apply();
  }
  const reset = () => { if (search) search.value = ''; setFilter('all'); };
  if (search) { search.addEventListener('input', apply); search.addEventListener('keydown', e => { if (e.key === 'Escape') { search.value = ''; apply(); } }); }
  if (clear) clear.addEventListener('click', () => { search.value = ''; apply(); search.focus(); });
  filters.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
  document.querySelectorAll('[data-jump-filter]').forEach(el => el.addEventListener('click', () => { if (search) search.value = ''; setFilter(el.dataset.jumpFilter); }));
  document.querySelectorAll('[data-quick]').forEach(el => el.addEventListener('click', () => {
    if (search) { setFilter('all'); search.value = el.dataset.quick; apply(); document.getElementById('guides').scrollIntoView(); search.focus({preventScroll: true}); }
  }));
  document.querySelectorAll('[data-reset]').forEach(el => el.addEventListener('click', () => { reset(); if (search) search.focus(); }));
  if (clearAll) clearAll.addEventListener('click', reset);
  const topic = new URLSearchParams(location.search).get('topic');
  if (topic) setFilter(topic); else apply();
})();
