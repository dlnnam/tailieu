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
