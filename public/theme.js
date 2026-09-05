(function () {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function isDark() {
    return document.documentElement.dataset.theme === "dark";
  }

  btn.setAttribute("aria-pressed", String(isDark()));

  btn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    btn.setAttribute("aria-pressed", String(next === "dark"));
  });
})();
