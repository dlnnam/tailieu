document.addEventListener("DOMContentLoaded", () => {
  const layout = document.querySelector("[data-post-layout]");
  
  // =========================================
  // DARK MODE - CHUYỂN ĐỔI GIAO DIỆN
  // =========================================

  const themeToggle = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;

  function updateThemeButton(theme) {
    if (!themeToggle) return;

    if (theme === "dark") {
      // Biểu tượng mặt trời
      themeToggle.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18"
             aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="none"
                  stroke="currentColor" stroke-width="2"/>
          <path d="M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42
                   M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2
                   M4.93 19.07l1.42-1.42
                   M17.65 6.35l1.42-1.42"
                fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round"/>
        </svg>`;
      themeToggle.setAttribute("aria-label", "Chuyển sang giao diện sáng");
    } else {
      // Biểu tượng mặt trăng
      themeToggle.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18"
             aria-hidden="true">
          <path fill="currentColor"
                d="M12 3a9 9 0 1 0 9 9
                   c0-.5 0-.9-.1-1.4
                   A5.5 5.5 0 0 1 13.4 3.1
                   9 9 0 0 0 12 3z"/>
        </svg>`;
      themeToggle.setAttribute("aria-label", "Chuyển sang giao diện tối");
    }
  }

  // Cập nhật biểu tượng theo giao diện hiện tại
  updateThemeButton(root.getAttribute("data-theme") || "light");

  // Xử lý khi nhấn nút
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", newTheme);

      try {
        localStorage.setItem("theme", newTheme);
      } catch (e) {
        // Vẫn chuyển giao diện nếu trình duyệt chặn localStorage
      }

      updateThemeButton(newTheme);
    });
  }

  const content = document.querySelector("[data-post-content]");
  const toc = document.querySelector("[data-post-toc]");
  const tocNav = document.querySelector("[data-toc-nav]");

  const typesetEl = (el) => {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      window.MathJax.typesetPromise([el]).catch(() => {});
    } else if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el);
    }
  };

  if (layout && content && toc && tocNav) {
    const headings = Array.from(content.querySelectorAll("h2, h3")).filter(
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
          const base = slugify(h.textContent || "") || `muc-${i + 1}`;
          let id = base;
          let n = 2;
          while (usedIds.has(id) || document.getElementById(id)) {
            id = `${base}-${n++}`;
          }
          h.id = id;
        }
        usedIds.add(h.id);

        const li = document.createElement("li");
        li.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";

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

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                linkMap.forEach((link) => link.classList.remove("is-active"));
                const activeLink = linkMap.get(entry.target.id);
                if (activeLink) activeLink.classList.add("is-active");
              }
            });
          },
          { rootMargin: "-15% 0px -70% 0px" }
        );
        headings.forEach((h) => observer.observe(h));
      }
    }
  }

  const proofs = Array.from(content ? content.querySelectorAll("details.env-proof") : []);
  const toolbar = document.querySelector("[data-proof-toolbar]");
  const toggleBtn = document.querySelector("[data-toggle-all-proofs]");

  proofs.forEach((detailsEl) => {
    detailsEl.addEventListener("toggle", () => {
      if (detailsEl.open) typesetEl(detailsEl);
    });
  });

  if (toolbar && toggleBtn && proofs.length > 0) {
    toolbar.hidden = false;
    toggleBtn.addEventListener("click", () => {
      const shouldOpenAll = proofs.some((d) => !d.open);
      proofs.forEach((d) => {
        d.open = shouldOpenAll;
      });
      toggleBtn.textContent = shouldOpenAll
        ? "Thu gọn tất cả chứng minh"
        : "Mở tất cả chứng minh";
    });
  }
});
