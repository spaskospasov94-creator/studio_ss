// ShotbyS : mode clair ou sombre.
// Par défaut, le site suit le réglage de l'appareil ; le bouton soleil/lune
// impose un mode, gardé dans ce navigateur (stockage local, envoyé nulle part).
{
  const root = document.documentElement;
  const KEY = "shotbys-theme";
  const sys = matchMedia("(prefers-color-scheme: light)");
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* rien */ }
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  const now = () => root.dataset.theme || (sys.matches ? "light" : "dark");

  const label = (b) => {
    const k = now() === "light" ? "theme.dark" : "theme.light";
    const text = typeof t === "function" ? t(k) : "";
    if (text) { b.setAttribute("aria-label", text); b.title = text; }
  };
  document.addEventListener("DOMContentLoaded", () => {
    for (const b of document.querySelectorAll(".theme")) {
      label(b);
      b.addEventListener("click", () => {
        const next = now() === "light" ? "dark" : "light";
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch { /* rien */ }
        document.querySelectorAll(".theme").forEach(label);
      });
    }
  });
  sys.addEventListener("change", () => document.querySelectorAll(".theme").forEach(label));
}
