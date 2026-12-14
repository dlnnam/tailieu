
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
      var done = function () {
        var o = b.textContent;
        b.textContent = 'Đã sao chép';
        setTimeout(function () { b.textContent = o; }, 1800);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(done);
      }
    });
  });

  // Phân trang ghi chép
  var list = document.querySelector('[data-notes]');
  if (!list) return;

  var pager = document.querySelector('[data-pager]');
  var statusEl = document.querySelector('[data-status]');
  var items = [].slice.call(list.querySelectorAll('.entry'));
  var perPage = parseInt(list.getAttribute('data-per-page'), 10) || 10;

  var params = new URLSearchParams(location.search);
  var page = parseInt(params.get('page'), 10) || 1;

  function render() {
    var pages = Math.max(1, Math.ceil(items.length / perPage));
    page = Math.min(Math.max(1, page), pages);

    var start = (page - 1) * perPage;

    items.forEach(function (el) {
      el.hidden = true;
    });

    items.slice(start, start + perPage).forEach(function (el) {
      el.hidden = false;
    });

    statusEl.textContent = items.length
      ? 'Hiển thị ' + (start + 1) + '–' +
        Math.min(start + perPage, items.length) +
        ' trong ' + items.length + ' bài'
      : 'Chưa có bài viết nào.';

    pager.innerHTML = '';

    if (pages > 1) {
      function add(label, p, current, disabled) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;

        if (current) b.setAttribute('aria-current', 'page');
        if (disabled) b.disabled = true;

        b.addEventListener('click', function () {
          page = p;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        pager.appendChild(b);
      }

      add('Trước', page - 1, false, page === 1);

      for (var i = 1; i <= pages; i++) {
        add(String(i), i, i === page, false);
      }

      add('Sau', page + 1, false, page === pages);
    }

    var p = new URLSearchParams();
    if (page > 1) p.set('page', page);

    var qs = p.toString();
    history.replaceState(
      null,
      '',
      location.pathname + (qs ? '?' + qs : '')
    );
  }

  render();
})();
