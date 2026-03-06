(() => {
  const storageKey = "photo-streams-theme";
  const root = document.documentElement;

  const applyTheme = (theme) => {
    if (!theme || theme === "system") {
      root.removeAttribute("data-theme");
      return;
    }

    root.setAttribute("data-theme", theme);
  };

  const getNextTheme = (theme) => {
    if (theme === "light") {
      return "dark";
    }

    if (theme === "dark") {
      return "system";
    }

    return "light";
  };

  const currentTheme = localStorage.getItem(storageKey) || "system";
  applyTheme(currentTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) {
      return;
    }

    toggle.addEventListener("click", () => {
      const activeTheme = root.getAttribute("data-theme") || "system";
      const nextTheme = getNextTheme(activeTheme);
      localStorage.setItem(storageKey, nextTheme);
      applyTheme(nextTheme);
    });
  });
})();
