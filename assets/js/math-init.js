// Hiển thị công thức bằng KaTeX. Thêm macro riêng của bạn vào `macros`.
(function () {
  if (!window.renderMathInElement) return;
  var envs = ['equation', 'equation*', 'align', 'align*', 'gather', 'gather*', 'CD'];
  var delimiters = [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '\\(', right: '\\)', display: false },
    { left: '$', right: '$', display: false }
  ].concat(envs.map(function (e) {
    return { left: '\\begin{' + e + '}', right: '\\end{' + e + '}', display: true };
  }));
  var macros = {
    '\\Hom': '\\operatorname{Hom}', '\\Ext': '\\operatorname{Ext}', '\\Tor': '\\operatorname{Tor}',
    '\\Spec': '\\operatorname{Spec}', '\\Proj': '\\operatorname{Proj}', '\\Ass': '\\operatorname{Ass}',
    '\\Supp': '\\operatorname{Supp}', '\\Ann': '\\operatorname{Ann}', '\\Soc': '\\operatorname{Soc}',
    '\\depth': '\\operatorname{depth}', '\\ht': '\\operatorname{ht}', '\\grade': '\\operatorname{grade}',
    '\\coker': '\\operatorname{coker}', '\\pd': '\\operatorname{pd}', '\\injdim': '\\operatorname{inj\\,dim}',
    '\\length': '\\operatorname{length}',
    '\\R': '\\mathbb{R}', '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}', '\\Q': '\\mathbb{Q}', '\\C': '\\mathbb{C}'
  };
  renderMathInElement(document.body, {
    delimiters: delimiters,
    macros: macros,
    throwOnError: false,
    ignoredClasses: ['no-math']
  });
})();
/* Thu nhỏ cỡ chữ công thức KaTeX (mặc định của KaTeX là 1.21em nên rất to) */
.katex {
  font-size: 1.05em !important; /* Hoặc 1em nếu muốn bằng hệt cỡ chữ thường */
}

/* Công thức khối (display math) có thể để nhỉnh hơn một chút và chống tràn ngang */
.katex-display {
  font-size: 1.08em !important;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.25rem 0;
}
