
document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // 1. DARK MODE - CHUYỂN ĐỔI GIAO DIỆN
  // =========================================

  const themeToggle = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;

  function updateThemeButton(theme) {
    if (!themeToggle) return;

    themeToggle.textContent = theme === "dark" ? "☀" : "☾";

    themeToggle.setAttribute(
      "aria-label",
      theme === "dark"
        ? "Chuyển sang giao diện sáng"
        : "Chuyển sang giao diện tối"
    );

    themeToggle.setAttribute("title",
      theme === "dark" ? "Giao diện sáng" : "Giao diện tối"
    );
  }

  // Đọc giao diện hiện tại
  let savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("theme") || "light";
  } catch (e) {}

  if (savedTheme !== "dark" && savedTheme !== "light") {
    savedTheme = "light";
  }

  // Nếu head.html đã thiết lập theme thì giữ nguyên
  const initialTheme = root.getAttribute("data-theme") || savedTheme;

  root.setAttribute("data-theme", initialTheme);
  updateThemeButton(initialTheme);

  // Xử lý nhấn nút chuyển đổi
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") || "light";

      const newTheme = currentTheme === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", newTheme);

      try {
        localStorage.setItem("theme", newTheme);
      } catch (e) {}

      updateThemeButton(newTheme);
    });
  }


  // =========================================
  // 2. CÁC PHẦN TỬ CỦA TRANG BÀI VIẾT
  // =========================================

  const layout = document.querySelector("[data-post-layout]");
  const content = document.querySelector("[data-post-content]");
  const toc = document.querySelector("[data-post-toc]");
  const tocNav = document.querySelector("[data-toc-nav]");


  // =========================================
  // 3. RENDER CÔNG THỨC TOÁN HỌC
  // =========================================

  const typesetEl = (el) => {
    if (!el) return;

    if (
      window.MathJax &&
      typeof window.MathJax.typesetPromise === "function"
    ) {
      window.MathJax.typesetPromise([el]).catch(() => {});
    } else if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el);
    }
  };


  // =========================================
  // 4. TẠO MỤC LỤC TỰ ĐỘNG
  // =========================================

  if (layout && content && toc && tocNav) {

    const headings = Array.from(
      content.querySelectorAll("h2, h3")
    ).filter(
      (h) => !h.closest(".references, .related")
    );

    if (headings.length >= 1) {

      const slugify = (str) =>
        str
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");

      const usedIds = new Set();

      const ul = document.createElement("ul");
      const linkMap = new Map();

      headings.forEach((h, i) => {

        if (!h.id) {

          const base =
            slugify(h.textContent || "") || `muc-${i + 1}`;

          let id = base;
          let n = 2;

          while (
            usedIds.has(id) ||
            document.getElementById(id)
          ) {
            id = `${base}-${n++}`;
          }

          h.id = id;
        }

        usedIds.add(h.id);

        const li = document.createElement("li");

        li.className =
          h.tagName === "H3" ? "toc-h3" : "toc-h2";

        const a = document.createElement("a");

        a.href = `#${h.id}`;
        a.textContent = (h.textContent || "").trim();

        li.appendChild(a);
        ul.appendChild(li);

        linkMap.set(h.id, a);
      });

      tocNav.appendChild(ul);

      toc.hidden = false;

      layout.classList.add("has-toc");

      typesetEl(tocNav);


      // Theo dõi mục đang đọc
      if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
          (entries) => {

            entries.forEach((entry) => {

              if (entry.isIntersecting) {

                linkMap.forEach((link) =>
                  link.classList.remove("is-active")
                );

                const activeLink =
                  linkMap.get(entry.target.id);

                if (activeLink) {
                  activeLink.classList.add("is-active");
                }
              }
            });
          },
          {
            rootMargin: "-15% 0px -70% 0px"
          }
        );

        headings.forEach((h) => observer.observe(h));
      }
    }
  }


  // =========================================
  // 5. QUẢN LÝ CÁC KHUNG CHỨNG MINH
  // =========================================

  const proofs = Array.from(
    content
      ? content.querySelectorAll("details.env-proof")
      : []
  );

  const toolbar = document.querySelector(
    "[data-proof-toolbar]"
  );

  const toggleBtn = document.querySelector(
    "[data-toggle-all-proofs]"
  );


  // Render công thức khi mở chứng minh
  proofs.forEach((detailsEl) => {

    detailsEl.addEventListener("toggle", () => {

      if (detailsEl.open) {
        typesetEl(detailsEl);
      }
    });
  });


  // Mở hoặc thu gọn tất cả chứng minh
  if (toolbar && toggleBtn && proofs.length > 0) {

    toolbar.hidden = false;

    toggleBtn.addEventListener("click", () => {

      const shouldOpenAll = proofs.some(
        (d) => !d.open
      );

      proofs.forEach((d) => {
        d.open = shouldOpenAll;
      });

      toggleBtn.textContent = shouldOpenAll
        ? "Thu gọn tất cả chứng minh"
        : "Mở tất cả chứng minh";
    });
  }

});
