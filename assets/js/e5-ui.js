// assets/js/e5-ui.js
(function initE5UI() {
  const cursor = document.getElementById("fastCursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    let cx = -100, cy = -100, rafId = null;
    window.addEventListener("mousemove", (e) => {
      cx = e.clientX - 9;
      cy = e.clientY - 9;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
          rafId = null;
        });
      }
    }, { passive: true });

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, input, textarea, select")) {
        cursor.classList.add("is-active");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, input, textarea, select")) {
        cursor.classList.remove("is-active");
      }
    });
  }

  const savedLang = localStorage.getItem("vania_e5_lang") || "fr";
  document.documentElement.lang = savedLang;
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === savedLang);
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      localStorage.setItem("vania_e5_lang", lang);
      document.documentElement.lang = lang;
      document.querySelectorAll("[data-lang-btn]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang);
      });
      if (typeof window.onLanguageChange === "function") {
        window.onLanguageChange(lang);
      }
    });
  });
})();