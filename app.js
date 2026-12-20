// ShotbyS : galerie, filtres et plein écran.
// Vos réglages et vos photos se trouvent dans photos.js.
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // ── Images d'exemple dessinées (remplacées dès que « src » est rempli) ──
  const PALETTES = [
    ["#2b1d3a", "#f08a5d", "#ffd6a5", "#6b4a6e", "#3d2a45", "#1a1220"],
    ["#9fb7c9", "#e6d8c3", "#fff3df", "#7c97ab", "#4f6b80", "#2d4354"],
    ["#0f1b3d", "#3b5b9a", "#ffd27a", "#2a3a66", "#1a2547", "#0b1229"],
    ["#f6c28b", "#fde7c8", "#fff4e0", "#e0a46a", "#c97d45", "#9a5530"],
    ["#cfe0c3", "#eef2df", "#fffbe8", "#7f9c7a", "#4c6b4d", "#24382a"],
    ["#6f7a83", "#b9bfc3", "#e8e8e4", "#5d676f", "#3f484f", "#262c31"],
    ["#3a1f2b", "#e4573d", "#ffc06b", "#8a3b3a", "#4e2230", "#1e0f16"],
    ["#07080f", "#1c2140", "#ff9f5a", "#1a1e33", "#11142a", "#05060d"],
    ["#d9dee0", "#f1f2ef", "#ffffff", "#a9b4b4", "#6f7f7d", "#3b4a48"],
    ["#a9c3dd", "#eef3f7", "#ffffff", "#8aa4bd", "#5b7690", "#2f4358"],
    ["#e8794a", "#f9c48d", "#fff0d6", "#c4552f", "#9a3a1f", "#5e2010"],
    ["#f4b7a6", "#fde3cf", "#fff6ea", "#c98f8f", "#7a5a6a", "#3a2c3a"],
  ];
  const RATIOS = [[3, 2], [2, 3], [4, 5], [3, 2], [2, 3], [16, 9], [4, 5], [3, 2], [2, 3], [16, 10], [4, 5], [3, 2]];

  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const ridge = (r, w, h, base, amp, n) => {
    let d = `M0 ${h} L0 ${base - r() * amp}`;
    for (let i = 1; i <= n; i++) d += ` L${i === n ? w : (w * i) / n + (r() - 0.5) * (w / n) * 0.6} ${base - r() * amp}`;
    return d + ` L${w} ${h} Z`;
  };
  const wave = (r, w, h, base, amp) => {
    const a = (r() - 0.5) * amp * 2, b = (r() - 0.5) * amp * 2;
    return `M0 ${h} L0 ${base} Q${w * 0.25} ${base - amp + a} ${w * 0.5} ${base + b * 0.3} T${w} ${base - a * 0.5} L${w} ${h} Z`;
  };
  const pines = (r, w, h, base, size, count, fill) => {
    let s = "";
    for (let i = 0; i < count; i++) {
      const x = (w * (i + r())) / count, t = size * (0.7 + r() * 0.6), y = base + r() * size * 0.15;
      s += `<path d="M${x} ${y - t} L${x - t * 0.22} ${y} L${x + t * 0.22} ${y} Z" fill="${fill}"/>`;
    }
    return s + `<rect x="0" y="${base}" width="${w}" height="${h - base}" fill="${fill}"/>`;
  };

  function scene(kind, p, idx) {
    const [rw, rh] = RATIOS[idx % RATIOS.length];
    const w = 1200, h = Math.round((1200 * rh) / rw);
    const [sky1, sky2, sun, far, mid, near] = PALETTES[p % PALETTES.length];
    const r = rng(idx * 97 + 13);
    const sx = w * (0.2 + r() * 0.6), sy = h * (kind === "mer" ? 0.5 : 0.3 + r() * 0.12), sr = w * 0.055;
    let s = `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient>` +
      `<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${near}"/></linearGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="url(#s)"/>` +
      `<circle cx="${sx}" cy="${sy}" r="${sr * 2.4}" fill="${sun}" opacity=".18"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sun}"/>`;

    if (kind === "montagne") {
      s += `<path d="${ridge(r, w, h, h * 0.55, h * 0.22, 6)}" fill="${far}"/>` +
        `<path d="${ridge(r, w, h, h * 0.72, h * 0.18, 9)}" fill="${mid}"/>` +
        `<path d="${ridge(r, w, h, h * 0.88, h * 0.1, 14)}" fill="${near}"/>`;
    } else if (kind === "mer") {
      const hz = h * 0.58;
      s += `<path d="${ridge(r, w * 0.45, hz, hz - h * 0.01, h * 0.05, 5)}" fill="${far}" transform="translate(${w * 0.5} 0)"/>` +
        `<rect y="${hz}" width="${w}" height="${h - hz}" fill="url(#w)"/>`;
      for (let i = 0; i < 9; i++) {
        const y = hz + 8 + i * (h - hz) / 10, lw = sr * (1.6 - i * 0.12) * (0.6 + r() * 0.8);
        s += `<rect x="${sx - lw}" y="${y}" width="${lw * 2}" height="${3 + i * 0.8}" rx="2" fill="${sun}" opacity="${0.75 - i * 0.07}"/>`;
      }
    } else if (kind === "ville") {
      for (const [layer, fill, top, lit] of [[0, far, 0.42, 0], [1, near, 0.55, 1]]) {
        let x = -10;
        while (x < w) {
          const bw = w * (0.04 + r() * 0.06), bh = h * (0.18 + r() * (layer ? 0.32 : 0.4)), y = h * top + (h * 0.45 - bh);
          s += `<rect x="${x}" y="${y}" width="${bw}" height="${h - y}" fill="${fill}"/>`;
          if (lit) for (let k = 0; k < 6; k++) if (r() > 0.45) s += `<rect x="${x + bw * (0.15 + r() * 0.6)}" y="${y + (h - y) * r() * 0.8 + 8}" width="${bw * 0.14}" height="${bw * 0.1}" fill="${sun}" opacity=".85"/>`;
          x += bw + w * 0.004;
        }
      }
    } else if (kind === "dunes") {
      s += `<path d="${wave(r, w, h, h * 0.6, h * 0.1)}" fill="${far}"/>` +
        `<path d="${wave(r, w, h, h * 0.74, h * 0.12)}" fill="${mid}"/>` +
        `<path d="${wave(r, w, h, h * 0.88, h * 0.08)}" fill="${near}"/>`;
    } else {
      s += `<path d="${wave(r, w, h, h * 0.55, h * 0.08)}" fill="${far}" opacity=".7"/>` +
        pines(r, w, h, h * 0.66, h * 0.22, 14, far) +
        `<rect y="${h * 0.6}" width="${w}" height="${h * 0.16}" fill="${sky2}" opacity=".35"/>` +
        pines(r, w, h, h * 0.8, h * 0.32, 9, mid) +
        pines(r, w, h, h * 0.97, h * 0.55, 5, near);
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
    return { url: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), w, h };
  }

  // ── Données ──
  // Modifications faites avec « Modifier le site », gardées dans ce navigateur
  const KEY = "ssphoto-modifications-v1";
  const ORIGINAL = JSON.stringify({ site: SITE, photos: PHOTOS });
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.site && Array.isArray(saved.photos)) {
      Object.assign(SITE, saved.site);
      PHOTOS.splice(0, PHOTOS.length, ...saved.photos);
    }
  } catch { /* stockage indisponible : on garde photos.js */ }
  const previews = {}; // fichiers choisis dans l'éditeur, affichés pour cette visite

  const fromList = () => PHOTOS.map((p, i) => {
    if (p.src) return { ...p, url: previews[p.src] || p.src };
    const sc = scene(p.exemple || "montagne", p.palette ?? i, i);
    return { ...p, url: sc.url, w: sc.w, h: sc.h, sample: true };
  });
  let items = fromList();
  let shown = items;
  let cat = "Toutes";
  let current = 0;
  let uploads = [];

  const meta = (p) => [p.categorie, p.lieu, p.annee].filter(Boolean).map(esc).join(" · ");
  const capHTML = (p) => `<strong>${esc(p.titre)}</strong><small>${meta(p)}</small>`;
  const imgAttrs = (p) => `src="${esc(p.url)}" alt="${esc(p.titre)}"${p.w ? ` width="${p.w}" height="${p.h}"` : ""} loading="lazy" decoding="async"`;
  const cats = () => ["Toutes", ...new Set(items.map((p) => p.categorie).filter(Boolean))];

  // ── Rendu ──
  function renderSite() {
    const name = SITE.nom || "ShotbyS";
    $("brand-img").alt = name;
    document.title = SITE.signature ? `${name} · ${SITE.signature}` : name;
    $("sig").textContent = SITE.signature || "Photographies";
    const hour = new Date().getHours();
    $("hello").textContent = `${hour >= 5 && hour < 18 ? "Bonjour" : "Bonsoir"} et bienvenue`;
    $("welcome").textContent = SITE.bienvenue || "Merci de passer par ici. Toutes les photos de ce portfolio ont été prises par moi : prenez votre temps, ouvrez celles qui vous parlent, et n'hésitez pas à m'écrire.";
    const n = items.length, c = cats().length - 1;
    $("count").textContent = `${n} photographie${n > 1 ? "s" : ""} · ${c} série${c > 1 ? "s" : ""}`;

    const f = items[0];
    if (f) {
      $("feature-img").src = f.url;
      $("feature-img").alt = f.titre || "";
      $("feature-cap").innerHTML = capHTML(f);
    }
    const a = items[Math.min(2, items.length - 1)];
    if (a) { $("about-img").src = a.url; $("about-img").alt = a.titre || ""; }

    const t = $("about-text");
    t.textContent = SITE.apropos || "Chaque image de ce site est un moment que j'ai eu envie de garder et de partager : une lumière, un lieu, une atmosphère. Merci de prendre le temps de les regarder. Bonne visite !";

    const counts = cats().slice(1).map((k) => [k, items.filter((p) => p.categorie === k).length]);
    const max = Math.max(1, ...counts.map((x) => x[1]));
    $("series").innerHTML = counts.map(([k, v]) =>
      `<li><span>${esc(k)}</span><span class="bar"><i data-w="${(v / max) * 100}"></i></span><b>${v}</b></li>`).join("");
    // largeur fixée en JS : la politique de sécurité interdit les styles écrits dans le HTML
    for (const i of $("series").querySelectorAll("i[data-w]")) i.style.width = i.dataset.w + "%";

    const ways = [];
    if (SITE.email) ways.push(`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
    if (SITE.instagram) ways.push(`<a href="https://www.instagram.com/${esc(encodeURIComponent(SITE.instagram.replace(/^@/, "")))}/" rel="noopener noreferrer" target="_blank">@${esc(SITE.instagram)}</a>`);
    if (SITE.ville) ways.push(`<span>${esc(SITE.ville)}</span>`);
    $("ways").innerHTML = ways.join("") || `<p class="todo">Ajoutez votre e-mail, votre Instagram et votre ville dans photos.js.</p>`;

    $("note").hidden = !items.some((p) => p.sample) && !uploads.length;
    $("copy").textContent = `© ${new Date().getFullYear()} ${name} · Tous droits réservés`;
    $("ed-open").hidden = SITE.modifier === false;
    renderFilters();
    renderGrid();
  }

  function renderFilters() {
    $("filters").innerHTML = cats().map((k) =>
      `<button type="button" data-cat="${esc(k)}" aria-pressed="${k === cat}">${esc(k)}</button>`).join("");
  }

  function renderGrid() {
    shown = cat === "Toutes" ? items : items.filter((p) => p.categorie === cat);
    $("grid").innerHTML = shown.map((p, i) =>
      `<button class="tile" type="button" data-i="${i}" aria-label="Ouvrir « ${esc(p.titre)} »"><img ${imgAttrs(p)}><span class="cap">${capHTML(p)}</span></button>`).join("")
      || `<p class="empty">Aucune photo dans cette catégorie.</p>`;
  }

  // ── Plein écran ──
  const lb = $("lb");
  function show(i) {
    current = (i + shown.length) % shown.length;
    const p = shown[current];
    $("lb-img").src = p.url;
    $("lb-img").alt = p.titre || "";
    const m = meta(p);
    $("lb-cap").innerHTML = `<strong>${esc(p.titre)}</strong>${m ? " · " + m : ""} <span>(${current + 1}/${shown.length})</span>`;
  }
  function open(i, list) {
    if (list) shown = list;
    show(i);
    if (!lb.open) lb.showModal();
  }

  // ── Événements ──
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    cat = b.dataset.cat;
    renderFilters();
    renderGrid();
  });
  $("grid").addEventListener("click", (e) => {
    const b = e.target.closest(".tile");
    if (b) open(+b.dataset.i);
  });
  $("feature").addEventListener("click", () => {
    cat = "Toutes"; renderFilters(); renderGrid(); open(0, items);
  });
  $("lb-close").addEventListener("click", () => lb.close());
  $("lb-prev").addEventListener("click", () => show(current - 1));
  $("lb-next").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", renderGrid);
  document.addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  let x0 = null;
  lb.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  lb.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  // Aperçu local de vos propres photos (rien n'est envoyé ni enregistré)
  $("pick").addEventListener("change", (e) => {
    const files = [...e.target.files].filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    uploads.forEach((u) => URL.revokeObjectURL(u));
    uploads = files.map((f) => URL.createObjectURL(f));
    items = files.map((f, i) => ({ titre: f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "), categorie: "Aperçu", url: uploads[i] }));
    cat = "Toutes";
    $("reset").hidden = false;
    renderSite();
    e.target.value = "";
  });
  $("reset").addEventListener("click", () => {
    uploads.forEach((u) => URL.revokeObjectURL(u));
    uploads = [];
    items = fromList();
    cat = "Toutes";
    $("reset").hidden = true;
    renderSite();
  });

  // ── Éditeur « Modifier le site » ──
  const ed = $("ed");
  const FIELDS = [["titre", "Titre", ""], ["categorie", "Catégorie", ""], ["lieu", "Lieu", ""], ["annee", "Année", ""], ["src", "Fichier", "wide"]];

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ site: SITE, photos: PHOTOS })); } catch { /* rien */ }
    $("ed-code").value = codeText();
  }
  function refresh() {
    if (uploads.length) { uploads.forEach((u) => URL.revokeObjectURL(u)); uploads = []; $("reset").hidden = true; }
    items = fromList();
    if (cat !== "Toutes" && !items.some((p) => p.categorie === cat)) cat = "Toutes";
    renderSite();
  }
  function renderEditor() {
    for (const el of ed.querySelectorAll("[data-site]")) el.value = SITE[el.dataset.site] ?? "";
    const list = fromList();
    const catList = [...new Set(PHOTOS.map((p) => p.categorie).filter(Boolean))];
    $("ed-list").innerHTML = PHOTOS.map((p, i) => `<li>
      <img src="${esc(list[i].url)}" alt="">
      <div class="ed-fields">${FIELDS.map(([k, label, cls]) => `<input class="${cls}" id="ed-${k}-${i}" data-i="${i}" data-k="${k}" value="${esc(p[k])}" aria-label="${label} de la photo ${i + 1}" placeholder="${k === "src" ? "photos/mon-image.jpg" : label}"${k === "categorie" ? ' list="ed-cats"' : ""} autocomplete="off">`).join("")}</div>
      <div class="ed-row">
        <button class="del" type="button" data-act="del" data-i="${i}">Supprimer</button>
        <button type="button" data-act="file" data-i="${i}" aria-label="Choisir le fichier image de la photo ${i + 1}">Image…</button>
        <button type="button" data-act="up" data-i="${i}" aria-label="Monter" ${i ? "" : "disabled"}>↑</button>
        <button type="button" data-act="down" data-i="${i}" aria-label="Descendre" ${i < PHOTOS.length - 1 ? "" : "disabled"}>↓</button>
      </div></li>`).join("") + `<datalist id="ed-cats">${catList.map((c) => `<option value="${esc(c)}">`).join("")}</datalist>`;
    $("ed-code").value = codeText();
  }
  function codeText() {
    return `// ShotbyS : vos réglages et la liste de vos photos.
// Fichier créé avec « Modifier le site ». Pour une photo, mettez le fichier
// dans le dossier photos/ et son chemin dans « src » (ex. "photos/mer.jpg").
// La première photo est mise en avant ; « src » vide = image d'exemple.

const SITE = ${JSON.stringify(SITE, null, 2)};

const PHOTOS = [
${PHOTOS.map((p) => "  " + JSON.stringify(p)).join(",\n")}
];
`;
  }
  function openEditor() {
    renderEditor();
    $("ed-msg").textContent = "";
    if (!ed.open) ed.showModal();
  }

  $("ed-open").addEventListener("click", openEditor);
  $("ed-close").addEventListener("click", () => ed.close());
  ed.addEventListener("click", (e) => { if (e.target === ed) ed.close(); });
  if (location.hash === "#edition") openEditor();

  let timer;
  ed.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.site) SITE[el.dataset.site] = el.value.trim();
    else if (el.dataset.k) PHOTOS[+el.dataset.i][el.dataset.k] = el.value.trim();
    else return;
    save();
    clearTimeout(timer);
    timer = setTimeout(refresh, 200);
  });

  const filePick = document.createElement("input");
  filePick.type = "file";
  filePick.accept = "image/*";
  let fileFor = -1;
  filePick.addEventListener("change", () => {
    const f = filePick.files[0];
    if (!f || fileFor < 0) return;
    const src = "photos/" + f.name;
    previews[src] = URL.createObjectURL(f);
    const p = PHOTOS[fileFor];
    p.src = src;
    if (!p.titre || p.titre === "Nouvelle photo") p.titre = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    save(); refresh(); renderEditor();
    $("ed-msg").textContent = `Pensez à copier « ${f.name} » dans le dossier photos/ du site.`;
    filePick.value = "";
  });

  $("ed-list").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    const i = +b.dataset.i, act = b.dataset.act;
    if (act === "file") { fileFor = i; filePick.click(); return; }
    if (act === "del") PHOTOS.splice(i, 1);
    if (act === "up" && i > 0) PHOTOS.splice(i - 1, 0, ...PHOTOS.splice(i, 1));
    if (act === "down" && i < PHOTOS.length - 1) PHOTOS.splice(i + 1, 0, ...PHOTOS.splice(i, 1));
    save(); refresh(); renderEditor();
  });
  $("ed-add").addEventListener("click", () => {
    PHOTOS.push({ src: "", titre: "Nouvelle photo", categorie: PHOTOS[0]?.categorie || "Paysage", lieu: "", annee: "", exemple: "montagne", palette: PHOTOS.length });
    save(); refresh(); renderEditor();
    const last = $(`ed-titre-${PHOTOS.length - 1}`);
    if (last) { last.focus(); last.select(); }
  });
  $("ed-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(codeText());
      $("ed-msg").textContent = "Code copié. Collez-le à la place du contenu de photos.js.";
    } catch {
      ed.querySelector("details").open = true;
      $("ed-code").select();
      $("ed-msg").textContent = "Copie automatique impossible ici : le code est sélectionné ci-dessous, copiez-le avec Ctrl+C (ou Cmd+C).";
    }
  });
  $("ed-dl").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([codeText()], { type: "text/javascript" }));
    a.download = "photos.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    $("ed-msg").textContent = "Si rien ne se télécharge (aperçu Claude), utilisez « Copier le code ».";
  });
  $("ed-undo").addEventListener("click", () => {
    const o = JSON.parse(ORIGINAL);
    for (const k of Object.keys(SITE)) delete SITE[k];
    Object.assign(SITE, o.site);
    PHOTOS.splice(0, PHOTOS.length, ...o.photos);
    try { localStorage.removeItem(KEY); } catch { /* rien */ }
    refresh(); renderEditor();
    $("ed-msg").textContent = "Modifications annulées : retour au contenu de photos.js.";
  });

  renderSite();
}
