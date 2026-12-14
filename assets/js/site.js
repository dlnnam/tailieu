
(function () {
  var root = document.documentElement;

  // Light / dark
  var tbtn = document.querySelector('[data-theme-toggle]');
  if (tbtn) {
    tbtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark';

      root.setAttribute('data-theme', next);

      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  // Sao chép liên kết
  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;

      var original = b.textContent;

      navigator.clipboard.writeText(location.href).then(function () {
        b.textContent = 'Đã sao chép';

        window.setTimeout(function () {
          b.textContent = original;
        }, 1800);
      }).catch(function () {});
    });
  });

  // Danh sách ghi chép: chỉ phân trang
  var list = document.querySelector('[data-notes]');
  if (!list) return;

  var pager = document.querySelector('[data-pager]');
  var statusEl = document.querySelector('[data-status]');
  var emptyEl = document.querySelector('[data-empty]');

  var items = Array.prototype.slice.call(
    list.querySelectorAll('.entry')
  );

  var perPage =
    parseInt(list.getAttribute('data-per-page'), 10) || 10;

  var params = new URLSearchParams(window.location.search);
  var page = parseInt(params.get('page'), 10) || 1;

  function render() {
    var pages = Math.max(1, Math.ceil(items.length / perPage));

    page = Math.min(Math.max(1, page), pages);

    var start = (page - 1) * perPage;

    items.forEach(function (item) {
      item.hidden = true;
    });

    items.slice(start, start + perPage).forEach(function (item) {
      item.hidden = false;
    });

    if (emptyEl) {
      emptyEl.hidden = items.length > 0;
    }

    if (statusEl) {
      statusEl.textContent = items.length
        ? 'Hiển thị ' + (start + 1) + '–' +
          Math.min(start + perPage, items.length) +
          ' trong ' + items.length + ' bài'
        : 'Chưa có bài viết nào.';
    }

    if (!pager) return;

    pager.innerHTML = '';

    if (pages > 1) {
      function addButton(label, targetPage, current, disabled) {
        var button = document.createElement('button');

        button.type = 'button';
        button.textContent = label;

        if (current) {
          button.setAttribute('aria-current', 'page');
        }

        if (disabled) {
          button.disabled = true;
        }

        button.addEventListener('click', function () {
          page = targetPage;
          render();

          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        });

        pager.appendChild(button);
      }

      addButton('Trước', page - 1, false, page === 1);

      for (var i = 1; i <= pages; i++) {
        addButton(String(i), i, i === page, false);
      }

      addButton('Sau', page + 1, false, page === pages);
    }

    var query = new URLSearchParams();

    if (page > 1) {
      query.set('page', page);
    }

    var suffix = query.toString();

    window.history.replaceState(
      null,
      '',
      window.location.pathname + (suffix ? '?' + suffix : '')
    );
  }

  render();
})();
