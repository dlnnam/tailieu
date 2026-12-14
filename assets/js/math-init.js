
// Hiển thị công thức toán bằng KaTeX
(function () {
  function renderMath() {
    if (!window.renderMathInElement) {
      console.error("KaTeX auto-render chưa được tải!");
      return;
    }

    var macros = {
      "\\Hom": "\\operatorname{Hom}",
      "\\Ext": "\\operatorname{Ext}",
      "\\Tor": "\\operatorname{Tor}",
      "\\Spec": "\\operatorname{Spec}",
      "\\Proj": "\\operatorname{Proj}",
      "\\Ass": "\\operatorname{Ass}",
      "\\Supp": "\\operatorname{Supp}",
      "\\Ann": "\\operatorname{Ann}",
      "\\Soc": "\\operatorname{Soc}",
      "\\depth": "\\operatorname{depth}",
      "\\ht": "\\operatorname{ht}",
      "\\grade": "\\operatorname{grade}",
      "\\coker": "\\operatorname{coker}",
      "\\pd": "\\operatorname{pd}",
      "\\injdim": "\\operatorname{inj\\,dim}",
      "\\length": "\\operatorname{length}",

      "\\R": "\\mathbb{R}",
      "\\Z": "\\mathbb{Z}",
      "\\N": "\\mathbb{N}",
      "\\Q": "\\mathbb{Q}",
      "\\C": "\\mathbb{C}",

      "\\m": "\\mathfrak{m}",
      "\\p": "\\mathfrak{p}",
      "\\q": "\\mathfrak{q}",
      "\\a": "\\mathfrak{a}",
      "\\b": "\\mathfrak{b}"
    };

    renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
        { left: "$", right: "$", display: false },
        { left: "\\begin{equation}", right: "\\end{equation}", display: true },
        { left: "\\begin{equation*}", right: "\\end{equation*}", display: true },
        { left: "\\begin{align}", right: "\\end{align}", display: true },
        { left: "\\begin{align*}", right: "\\end{align*}", display: true },
        { left: "\\begin{gather}", right: "\\end{gather}", display: true },
        { left: "\\begin{gather*}", right: "\\end{gather*}", display: true }
      ],
      macros: macros,
      throwOnError: false,
      ignoredClasses: [
        "no-math",
        "math-display"
      ],
      strict: false
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderMath);
  } else {
    renderMath();
  }
})();
