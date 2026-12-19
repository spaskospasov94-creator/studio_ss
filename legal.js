// Remplit la page Confidentialité avec les informations de photos.js.
{
  try {
    const saved = JSON.parse(localStorage.getItem("ssphoto-modifications-v1"));
    if (saved && saved.site) Object.assign(SITE, saved.site);
  } catch { /* stockage indisponible : on garde photos.js */ }

  const name = SITE.nom || "SSPhoto";
  const todo = (el, text) => { el.textContent = text; el.classList.add("todo"); };

  for (const el of document.querySelectorAll("[data-f]")) {
    const f = el.dataset.f;
    if (f === "nom") el.textContent = name;
    else if (f === "copy") el.textContent = `© ${new Date().getFullYear()} ${name} · Tous droits réservés`;
    else if (f === "email") {
      if (!SITE.email) { todo(el, "À compléter : ajoutez votre e-mail dans photos.js"); continue; }
      const a = document.createElement("a");
      a.href = "mailto:" + SITE.email;
      a.textContent = SITE.email;
      el.replaceChildren(a);
    } else if (SITE[f]) el.textContent = SITE[f];
    else todo(el, `À compléter : renseignez « ${f} » dans photos.js`);
  }
}
