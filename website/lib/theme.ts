export const THEME_KEY = "theme";

/** Runs before the page paints, so visitors never see a flash of the wrong theme. */
export const THEME_SCRIPT = `(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let saved = null;
    try { saved = localStorage.getItem("${THEME_KEY}"); } catch {}
    document.documentElement.classList.toggle("dark", saved ? saved === "dark" : system.matches);
  };
  apply();
  system.addEventListener("change", apply);
})();`;
