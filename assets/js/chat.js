// Chatbot hỏi đáp theo bài viết. Phải chạy TRƯỚC math-init.js để đọc được mã TeX gốc.
(function () {
  var post = document.querySelector('[data-post-content]');
  var me = document.querySelector('script[data-chat-endpoint]');
  if (!post || !me) return;
  var endpoint = me.getAttribute('data-chat-endpoint');
  var copy = post.cloneNode(true);
  copy.querySelectorAll('[data-proof-toolbar], script').forEach(function (n) { n.remove(); });
  var title = (document.querySelector('.post-title') || {}).textContent || document.title;
  var article = copy.textContent.replace(/\n{3,}/g, '\n\n').trim();
  // Tài liệu kèm theo: tên file khai báo ở tai_lieu, đặt trong assets/tai-lieu/
  var names = (me.getAttribute('data-chat-sources') || '').split('|').filter(Boolean);
  var sources = Promise.all(names.map(function (name) {
    return fetch(new URL('../tai-lieu/' + encodeURIComponent(name), me.src)).then(function (r) {
      if (!r.ok) throw new Error();
      return r.text();
    }).then(function (t) { return '\n\n=== Tài liệu: ' + name + ' ===\n' + t; })
      .catch(function () { console.warn('Không đọc được tài liệu: ' + name); return ''; });
  }));
  var history = [], quote = '', picked = '', busy = false;

  function el(tag, cls, text, parent) {
    var n = document.createElement(tag);
    n.className = cls;
    if (text) n.textContent = text;
    (parent || document.body).appendChild(n);
    return n;
  }
  function button(cls, text, parent) { var b = el('button', cls, text, parent); b.type = 'button'; return b; }

  var open = button('chat-open no-math', 'Hỏi về bài này');
  var box = el('section', 'chat-box');
  box.hidden = true;
  box.setAttribute('aria-label', 'Hỏi đáp về bài viết');
  var head = el('div', 'chat-head', '', box);
  el('strong', '', 'Hỏi về bài này', head);
  var close = button('chat-x', '✕', head);
  close.setAttribute('aria-label', 'Đóng khung chat');
  var log = el('div', 'chat-log', '', box);
  log.setAttribute('aria-live', 'polite');
  el('div', 'chat-msg bot', 'Bạn gõ câu hỏi, hoặc bôi đen một đoạn trong bài rồi bấm “Hỏi đoạn này”.', log);
  var chip = el('div', 'chat-quote', '', box);
  chip.hidden = true;
  var chipText = el('span', '', '', chip);
  var drop = button('chat-x', '✕', chip);
  drop.setAttribute('aria-label', 'Bỏ đoạn trích');
  var row = el('div', 'chat-row', '', box);
  var input = el('textarea', '', '', row);
  input.rows = 2;
  input.placeholder = 'Câu hỏi của bạn…';
  var send = button('chat-send', 'Gửi', row);
  var ask = button('chat-ask', 'Hỏi đoạn này');
  ask.hidden = true;

  function math(node) {
    if (window.renderMathInElement) renderMathInElement(node, {
      delimiters: [
        { left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      macros: 'Hom Ext Tor Spec Proj Ass Supp Ann Soc depth ht grade coker pd length Min Max Ker Im dim'.split(' ').reduce(function (m, n) {
        if (n !== 'dim' && n !== 'Ker' && n !== 'Im') m['\\' + n] = '\\operatorname{' + n + '}';
        return m;
      }, { '\\R': '\\mathbb{R}', '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}' })
    });
  }
  function setQuote(q) {
    quote = q.slice(0, 3000);
    chip.hidden = !quote;
    chipText.textContent = quote;
    math(chipText);
  }
  function show(yes) { box.hidden = !yes; open.hidden = yes; if (yes) input.focus(); }
  function say(who, text) {
    var m = el('div', 'chat-msg ' + who, text, log);
    math(m);
    log.scrollTop = who === 'bot' ? m.offsetTop - log.offsetTop : log.scrollHeight;
    return m;
  }

  // Lấy đoạn bôi đen, đổi công thức đã hiển thị về mã TeX
  function selected() {
    var s = window.getSelection();
    if (!s.rangeCount || s.isCollapsed) return '';
    var r = s.getRangeAt(0).cloneRange();
    if (!post.contains(r.commonAncestorContainer)) return '';
    function math_of(n) { return (n.nodeType === 1 ? n : n.parentElement).closest('.katex-display, .katex'); }
    var a = math_of(r.startContainer), b = math_of(r.endContainer);
    if (a) r.setStartBefore(a.closest('.katex-display') || a);
    if (b) r.setEndAfter(b.closest('.katex-display') || b);
    var d = document.createElement('div');
    d.appendChild(r.cloneContents());
    d.querySelectorAll('.katex').forEach(function (k) {
      var t = k.querySelector('annotation');
      if (t) k.replaceWith('$' + t.textContent + '$');
    });
    return d.textContent.trim();
  }

  var timer;
  document.addEventListener('selectionchange', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      picked = selected();
      ask.hidden = !picked;
      if (!picked) return;
      var rect = window.getSelection().getRangeAt(0).getBoundingClientRect();
      // đặt nút bên dưới đoạn chọn để không đè lên menu sao chép của điện thoại
      ask.style.top = Math.min(rect.bottom + 8, innerHeight - 48) + 'px';
      ask.style.left = Math.max(8, Math.min(rect.left, innerWidth - 150)) + 'px';
    }, 250);
  });
  addEventListener('scroll', function () { ask.hidden = true; }, { passive: true });
  ask.addEventListener('pointerdown', function (e) { e.preventDefault(); });
  ask.addEventListener('click', function () {
    setQuote(picked);
    ask.hidden = true;
    window.getSelection().removeAllRanges();
    show(true);
  });

  function submit() {
    var q = input.value.trim() || (quote ? 'Giải thích giúp mình đoạn này.' : '');
    if (!q || busy) return;
    var full = quote ? 'Đoạn trích trong bài:\n"""\n' + quote + '\n"""\n\n' + q : q;
    say('user', quote ? '“' + quote + '”\n\n' + q : q);
    history.push({ role: 'user', content: full });
    input.value = '';
    setQuote('');
    busy = send.disabled = true;
    var wait = say('bot', 'Đang trả lời…');
    sources.then(function (docs) {
      return fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title, article: article + docs.join(''), messages: history.slice(-9) })
      });
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(data.error || 'Lỗi ' + res.status);
        history.push({ role: 'assistant', content: data.answer });
        wait.remove();
        say('bot', data.answer);
      });
    }).catch(function (e) {
      history.pop();
      input.value = q;
      wait.textContent = endpoint ? 'Chưa gửi được: ' + e.message + '. Bạn thử gửi lại.' : 'Chatbot chưa được cấu hình (thiếu chat_endpoint trong _config.yml).';
    }).then(function () { busy = send.disabled = false; });
  }

  open.addEventListener('click', function () { show(true); });
  close.addEventListener('click', function () { show(false); });
  drop.addEventListener('click', function () { setQuote(''); });
  send.addEventListener('click', submit);
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') show(false);
    if (e.target === input && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); }
  });
})();
