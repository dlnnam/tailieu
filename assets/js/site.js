(function () {
  var root = document.documentElement;

  // Light / dark
  var tbtn = document.querySelector('[data-theme-toggle]');
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Sao chép liên kết
  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () { var o = b.textContent; b.textContent = 'Đã sao chép'; setTimeout(function () { b.textContent = o; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done);
    });
  });

  // Tìm kiếm, lọc và phân trang ở /notes/
  var list = document.querySelector('[data-notes]');
  if (!list) return;
  var form = document.querySelector('[data-filters]');
  var qIn = form.querySelector('[name=q]');
  var catSel = form.querySelector('[name=category]');
  var chips = [].slice.call(form.querySelectorAll('[data-tag]'));
  var statusEl = document.querySelector('[data-status]');
  var pager = document.querySelector('[data-pager]');
  var emptyEl = document.querySelector('[data-empty]');
  var items = [].slice.call(list.querySelectorAll('.entry'));
  var perPage = parseInt(list.getAttribute('data-per-page'), 10) || 10;

  var norm = function (s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  };

  var sp = new URLSearchParams(location.search);
  var state = { q: sp.get('q') || '', category: sp.get('category') || '', tag: sp.get('tag') || '', page: parseInt(sp.get('page'), 10) || 1 };

  function render() {
    var terms = norm(state.q).split(/\s+/).filter(Boolean);
    var tagN = norm(state.tag);
    var hits = items.filter(function (el) {
      var hay = norm(el.getAttribute('data-search'));
      if (!terms.every(function (t) { return hay.indexOf(t) > -1; })) return false;
      if (state.category && el.getAttribute('data-category') !== state.category) return false;
      if (tagN && el.getAttribute('data-tags').split('|').map(norm).indexOf(tagN) < 0) return false;
      return true;
    });
    var pages = Math.max(1, Math.ceil(hits.length / perPage));
    state.page = Math.min(Math.max(1, state.page), pages);
    var start = (state.page - 1) * perPage;
    items.forEach(function (el) { el.hidden = true; });
    hits.slice(start, start + perPage).forEach(function (el) { el.hidden = false; });

    emptyEl.hidden = hits.length > 0;
    statusEl.textContent = hits.length
      ? 'Hiển thị ' + (start + 1) + '–' + Math.min(start + perPage, hits.length) + ' trong ' + hits.length + ' bài'
      : '';

    qIn.value = state.q;
    catSel.value = state.category;
    chips.forEach(function (c) {
      var on = tagN && norm(c.getAttribute('data-tag')) === tagN;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    pager.innerHTML = '';
    if (pages > 1) {
      var add = function (label, p, current, disabled) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = label;
        if (current) b.setAttribute('aria-current', 'page');
        if (disabled) b.disabled = true;
        b.addEventListener('click', function () { state.page = p; render(); window.scrollTo({ top: 0 }); });
        pager.appendChild(b);
      };
      add('Trước', state.page - 1, false, state.page === 1);
      for (var i = 1; i <= pages; i++) add(String(i), i, i === state.page, false);
      add('Sau', state.page + 1, false, state.page === pages);
    }

    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.category) p.set('category', state.category);
    if (state.tag) p.set('tag', state.tag);
    if (state.page > 1) p.set('page', state.page);
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  qIn.addEventListener('input', function () { state.q = qIn.value; state.page = 1; render(); });
  catSel.addEventListener('change', function () { state.category = catSel.value; state.page = 1; render(); });
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var t = c.getAttribute('data-tag');
      state.tag = norm(state.tag) === norm(t) ? '' : t; state.page = 1; render();
    });
  });
  render();
})();
