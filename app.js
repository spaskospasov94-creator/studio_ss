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
  // Modifications faites avec « Modifier le site », gardées dans ce navigateur.
  // Reprises seulement à l'adresse #edition : ailleurs, on voit le site public tel qu'il est en ligne.
  const KEY = "ssphoto-modifications-v1";
  const ORIGINAL = JSON.stringify({ site: SITE, photos: PHOTOS });
  try {
    const saved = location.hash === "#edition" ? JSON.parse(localStorage.getItem(KEY)) : null;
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

  // catégorie affichée dans la langue choisie (la clé reste celle de photos.js)
  const catLabel = (k) => {
    if (k === "Toutes") return t("cat.all");
    const own = I18N[LANG]["cat." + k];
    if (own) return own;
    const p = items.find((x) => x.categorie === k);
    return (p && p["categorie_" + LANG]) || k;
  };
  const title = (p) => tr(p, "titre");
  const meta = (p) => [p.categorie && catLabel(p.categorie), tr(p, "lieu"), p.annee].filter(Boolean).map(esc).join(" · ");
  const capHTML = (p) => `<strong>${esc(title(p))}</strong><small>${meta(p)}</small>`;
  const alt = (p) => tr(p, "desc") || title(p);
  // Versions légères (dossier vignettes/) : le navigateur prend la plus petite qui suffit à la largeur affichée
  const setSrc = (im, p, sizes) => {
    if (p.leger && p.w && p.url === p.src) {
      const base = "vignettes/" + p.src.split("/").pop().replace(/\.\w+$/, "");
      im.sizes = sizes;
      im.srcset = [500, 800, 1200].map((w) => `${base}-${w}.webp ${w}w`).concat(p.w > 1200 ? `${p.url} ${p.w}w` : []).join(", ");
    } else im.removeAttribute("srcset");
    im.src = p.url;
  };
  // Version légère absente : on revient à la photo d'origine
  document.addEventListener("error", (e) => { if (e.target.srcset) e.target.removeAttribute("srcset"); }, true);
  const imgAttrs = (p) => `alt="${esc(alt(p))}"${p.w ? ` width="${p.w}" height="${p.h}"` : ""} loading="lazy" decoding="async"`;
  // Ordre des filtres ; une catégorie absente de cette liste s'ajoute à la fin
  const CAT_ORDER = ["Portraits & familles", "Événements & anniversaires", "Séries & projets perso"];
  const catRank = (k) => (CAT_ORDER.indexOf(k) + 1) || CAT_ORDER.length + 1;
  const cats = () => ["Toutes", ...[...new Set(items.map((p) => p.categorie).filter(Boolean))].sort((a, b) => catRank(a) - catRank(b))];

  const SVC = typeof SERVICES !== "undefined" && Array.isArray(SERVICES) ? SERVICES : [];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const ICON_GO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

  // ── Rendu ──
  function renderSite() {
    const name = SITE.nom || "ShotbyS";
    const sig = tr(SITE, "signature");
    document.title = t("meta.title") || (sig ? `${name} · ${sig}` : name);
    // même nom, en clair, visible seulement là où il passe sur la photo
    $("sig-on").innerHTML = $("sig").innerHTML = `<span class="line">${esc(SITE.responsable || sig || t("sig.default")).split(" ").map((w) => `<span>${w}</span>`).join(" ")}</span>`;
    $("sub").textContent = tr(SITE, "bienvenue") || t("hero.sub", tr(SITE, "ville"));

    renderPanels();

    const portrait = SITE.portrait ? { url: previews[SITE.portrait] || SITE.portrait, titre: SITE.responsable } : items.find((p) => p.src === SITE.photoApropos) || items[Math.min(2, items.length - 1)];
    if (portrait) { setSrc($("about-img"), portrait, "(max-width: 900px) 92vw, 40vw"); $("about-img").alt = SITE.portrait ? (SITE.responsable || name) : alt(portrait); }
    $("about-text").textContent = tr(SITE, "apropos") || t("about.default");

    const wide = items.find((p) => p.src && p.src === SITE.photoPleine), wideBox = $("wide-shot");
    wideBox.hidden = !wide;
    if (wide) {
      const im = wideBox.firstElementChild;
      im.alt = alt(wide);
      im.style.objectPosition = wide.cadre || "";
      setSrc(im, wide, "100vw");
    }

    const facts = [];
    if (SITE.ville) facts.push([t("about.where"), esc(tr(SITE, "ville"))]);
    facts.push([t("about.what"), esc(t("about.subjects"))]);
    if (SITE.instagram) facts.push([t("about.find"), igLink("")]);
    $("facts").innerHTML = facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join("");

    $("svc").innerHTML = SVC.map((v, i) =>
      `<li><a href="#contact" data-svc="${i}" aria-label="${esc(t("service.ask") + " : " + tr(v, "nom"))}">` +
      `<span class="shot${v.tirage ? " print" : ""}"><img alt="" loading="lazy" decoding="async"></span>` +
      `<h3>${esc(tr(v, "nom"))}</h3><p>${esc(tr(v, "texte"))}</p><span class="price">${esc(tr(v, "prix") || t("price.ask"))}</span>` +
      `<span class="go">${ICON_GO}</span></a></li>`).join("");
    // une photo par séance : « photo » (photos.js), sinon la première de la catégorie
    [...$("svc").querySelectorAll(".shot")].forEach((box, i) => {
      const v = SVC[i], p = items.find((x) => x.src && x.src === v.photo) || items.find((x) => x.categorie === v.nom) || items[0];
      if (!p) { box.remove(); return; }
      const im = box.firstElementChild;
      im.style.objectPosition = v.cadre || p.cadre || "";
      setSrc(im, p, "(max-width: 900px) 92vw, 340px");
    });
    $("seances").hidden = !SVC.length;
    const sel = $("f-subject"), keep = sel.value;
    sel.innerHTML = [...SVC.map((v) => tr(v, "nom")), t("f.other")].map((n) => `<option>${esc(n)}</option>`).join("");
    if ([...sel.options].some((o) => o.value === keep)) sel.value = keep;

    const ways = [];
    if (SITE.email) ways.push(`<a class="mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`, `<button class="link copy" id="copy-mail" type="button">${esc(t("f.copy"))}</button>`);
    if (SITE.instagram) ways.push(igLink("ig"));
    $("ways").innerHTML = ways.join("");
    $("form").hidden = !SITE.email;

    $("copy").textContent = t("copy", name);
    $("ed-open").hidden = SITE.modifier === false;
    renderFilters();
    renderGrid();
  }
  function igLink(cls) {
    const u = SITE.instagram.replace(/^@/, "");
    return `<a class="${cls}" href="https://www.instagram.com/${esc(encodeURIComponent(u))}/" rel="noopener noreferrer" target="_blank">Instagram @${esc(u)}</a>`;
  }

  // ── Ouverture : un panneau par catégorie, les photos y défilent à tour de rôle ──
  const hero = $("hero");
  const TURN_MS = 2400; // un panneau change de photo à chaque tour
  let panels = [], turn = 0, turnTimer = 0, playing = !still.matches, heroSeen = true;
  function renderPanels() {
    // « animation » (photos.js) : ordre choisi pour l'ouverture ; sans choix pour une catégorie, toutes ses photos
    const order = SITE.animation || [];
    panels = cats().slice(1, 5).map((k) => {
      const all = items.filter((p) => p.categorie === k);
      const chosen = order.map((s) => all.find((p) => p.src === s)).filter(Boolean);
      return { cat: k, photos: chosen.length ? chosen : all, at: 0 };
    });
    $("panels").innerHTML = panels.map((g) => {
      const words = I18N[LANG]["kw." + g.cat];
      return `<a class="panel" href="#galerie" data-cat="${esc(g.cat)}">` +
        g.photos.map((p) => `<img alt=""${p.w ? ` width="${p.w}" height="${p.h}"` : ""} decoding="async">`).join("") +
        `<span class="panel-text"><strong>${esc(catLabel(g.cat))}</strong>${words ? `<small>${esc(words)}</small>` : ""}</span></a>`;
    }).join("");
    panels.forEach((g, i) => {
      g.imgs = [...$("panels").children[i].querySelectorAll("img")];
      // « cadre » (photos.js) : partie de la photo à garder visible quand le panneau la recadre
      g.imgs.forEach((im, k) => { im.style.objectPosition = g.photos[k].cadre || ""; });
      if (i === 0) g.imgs[0].fetchPriority = "high";
      load(g, 0).classList.add("on");
    });
    turn = 0;
    // trois catégories : composition superposée ; sinon, simple grille
    hero.classList.toggle("collage", panels.length === 3);
    hero.classList.toggle("still", still.matches || !panels.some((g) => g.photos.length > 1));
    schedule();
  }
  // Chaque photo n'est téléchargée que juste avant son tour
  function load(g, k) {
    const im = g.imgs[k];
    if (!im.hasAttribute("src")) {
      const p = g.photos[k], box = im.parentElement;
      setSrc(im, p, Math.ceil(Math.max(box.clientWidth, p.w ? box.clientHeight * p.w / p.h : 0)) + "px");
    }
    return im;
  }
  function nextTurn() {
    const g = panels[turn % panels.length], k = (g.at + 1) % g.photos.length;
    turn++;
    if (k !== g.at) {
      const im = load(g, k);
      // Pas encore chargée : on garde la photo en cours et on réessaie au tour suivant
      if (im.complete && im.naturalWidth) { g.imgs[g.at].classList.remove("on"); im.classList.add("on"); g.at = k; }
    }
    schedule();
  }
  const running = () => playing && heroSeen && !document.hidden && !hero.classList.contains("still");
  function schedule() {
    clearTimeout(turnTimer);
    const run = running();
    hero.classList.toggle("paused", !playing);
    if (!run) return;
    const g = panels[turn % panels.length];
    load(g, (g.at + 1) % g.photos.length);
    turnTimer = setTimeout(nextTurn, TURN_MS);
  }
  $("play").addEventListener("click", () => {
    playing = !playing;
    $("play").setAttribute("aria-label", t(playing ? "hero.pause" : "hero.play"));
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  // Un panneau ouvre la galerie sur sa catégorie
  $("panels").addEventListener("click", (e) => {
    const a = e.target.closest(".panel");
    if (a) { cat = a.dataset.cat; renderFilters(); renderGrid(); }
  });

  // en-tête : sans filet sur l'ouverture, avec filet ensuite
  const top = $("top");
  new IntersectionObserver(([e]) => {
    top.classList.toggle("solid", !e.isIntersecting);
    const seen = e.intersectionRatio > 0;
    if (seen !== heroSeen) { heroSeen = seen; schedule(); }
  }, { rootMargin: `-${top.offsetHeight}px 0px 0px 0px` }).observe(hero);

  // menu (téléphone et tablette)
  const menuBtn = $("menu-btn");
  function menu(open) {
    top.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.querySelector(".menu-word").textContent = open ? t("menu.close").split(" ")[0] : t("menu.open");
    document.documentElement.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", () => menu(!top.classList.contains("open")));
  $("nav").addEventListener("click", (e) => { if (e.target.closest("a[href^='#']")) menu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && top.classList.contains("open")) { menu(false); menuBtn.focus(); } });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) menu(false); });

  // ── Galerie ──
  function renderFilters() {
    $("filters").innerHTML = cats().map((k) =>
      `<button type="button" data-cat="${esc(k)}" aria-pressed="${k === cat}">${esc(catLabel(k))}</button>`).join("");
  }
  function renderGrid() {
    shown = cat === "Toutes" ? items : items.filter((p) => p.categorie === cat);
    $("grid").innerHTML = shown.map((p, i) =>
      `<button class="tile" type="button" data-i="${i}" aria-label="${esc(t("tile.open", title(p)))}"><img ${imgAttrs(p)}><span class="cap">${capHTML(p)}</span></button>`).join("")
      || `<p class="empty">${esc(t("grid.empty"))}</p>`;
    layoutGrid();
  }
  // Galerie superposée : les photos vont par scènes de trois (deux sur téléphone), chacune posée sur le bord
  // de sa voisine. On essaie toutes les dispositions et on garde celle qui laisse les sujets visibles
  // (« sujet » dans photos.js) avec le moins de vide. Unités : largeur de la galerie = 1.
  const ratio = (p) => (p.w && p.h ? p.w / p.h : 1.5);
  const subject = (p) => {
    const v = String(p.sujet || "").trim().split(/[\s,]+/).map(Number);
    return v.length === 4 && v.every(Number.isFinite) ? v.map((n) => n / 100) : [0.25, 0.15, 0.75, 0.75];
  };
  const orders = (n) => (n === 1 ? [[0]] : n === 2 ? [[0, 1], [1, 0]] : [[0, 1, 2], [2, 1, 0], [1, 0, 2], [0, 2, 1], [1, 2, 0], [2, 0, 1]]);
  const cross = (a, b) => [Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)];
  // part du sujet de « under » cachée par « over »
  function hidden(under, over) {
    const [l, t0, r, b] = under.s, slip = 0.02; // marge pour le glissement au défilement
    const box = { x: under.x + l * under.w, y: under.y + t0 * under.h - slip, w: (r - l) * under.w, h: (b - t0) * under.h + 2 * slip };
    const [cx, cy] = cross(box, over);
    return cx > 0 && cy > 0 ? (cx * cy) / (box.w * box.h) : 0;
  }
  const DROPS = { 1: [[0]], 2: [[0, 0.22], [0.22, 0], [0, 0.4], [0.4, 0]], 3: [[0, 0.2, 0.06], [0.16, 0, 0.26], [0.26, 0.1, 0], [0.06, 0.24, 0], [0, 0.12, 0.3], [0.2, 0, 0.1]] };
  function scenes(list, phone) {
    const size = phone ? 2 : 3, gap = phone ? 0.05 : 0.03, placed = [];
    let rest = list.map((p, i) => ({ i, r: ratio(p), s: subject(p) })), last = -1, side = 0;
    while (rest.length) {
      const n = rest.length % size === 1 && rest.length > 1 && !phone ? 2 : Math.min(size, rest.length), set = rest.slice(0, n);
      rest = rest.slice(n);
      let best = null;
      const floor = placed.reduce((m, q) => Math.max(m, q.y + q.h), 0);
      const attempt = (tiles, cost, drop) => {
        // devant ou derrière : chaque paire voisine est essayée dans les deux sens
        for (let z = 0; z < 1 << (n - 1); z++) {
          let c = cost;
          const t1 = tiles.map((q) => ({ ...q, z: 1 }));
          for (let k = 1; k < n; k++) t1[k].z = t1[k - 1].z + (z >> (k - 1) & 1 ? 1 : -1);
          for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
            const [cx, cy] = cross(t1[a], t1[b]), on = cx > 0 && cy > 0;
            if (b > a + 1) { if (on) c += 5; continue; }
            if (!on) { c += 3; continue; }
            const [under, over] = t1[a].z < t1[b].z ? [t1[a], t1[b]] : [t1[b], t1[a]];
            c += 40 * hidden(under, over);
            // celle de derrière doit dépasser en haut ou en bas, sinon on croit voir deux photos côte à côte
            const peek = Math.max(over.y - under.y, under.y + under.h - over.y - over.h);
            c += Math.max(0, (phone ? 0.09 : 0.06) - peek) * 30;
            const part = cx * cy / Math.min(under.w * under.h, over.w * over.h);
            c += Math.max(0, 0.07 - part) * 8 + Math.max(0, part - 0.2) * 8;
          }
          // la scène remonte dans les creux de la précédente, sans la toucher
          let lift = placed.length ? -Infinity : 0;
          for (const q of placed) for (const u of t1) if (u.x < q.x + q.w + gap / 2 && q.x < u.x + u.w + gap / 2) lift = Math.max(lift, q.y + q.h + gap - u.y);
          if (!Number.isFinite(lift)) lift = floor;
          c += (Math.max(...t1.map((q) => q.y + q.h)) + lift - floor) * 1.1 + (drop === last ? 0.25 : 0);
          if (!best || c < best.c) best = { c, drop, t: t1.map((q) => ({ ...q, y: q.y + lift, front: q.z > Math.min(...t1.map((u) => u.z)) })) };
        }
      };
      const area = phone ? [0.4, 0.27] : [0.21, 0.1, 0.075];
      for (const [oi, order] of orders(n).entries()) for (const sizes of orders(n)) {
        const row = order.map((k, x) => ({ ...set[k], w: Math.sqrt(area[sizes[x]] * set[k].r) }));
        for (const over of n === 1 ? [0] : phone ? [0.07, 0.11] : [0.04, 0.065]) {
          // une photo seule reste raisonnable ; sinon la scène va presque d'un bord à l'autre
          const wide = n === 1 ? Math.min(1, (phone ? 0.92 : 0.46) * Math.sqrt(set[0].r)) : phone ? 1 : 0.95;
          const k = (wide + over * (n - 1)) / row.reduce((m, q) => m + q.w, 0);
          for (const [d, drop] of DROPS[n].entries()) {
            let x = side ? 1 - wide : 0;
            const tiles = row.map((q, m) => {
              const w = q.w * k, h = w / q.r, tile = { ...q, x, y: drop[m] * (phone ? 0.8 : 0.75), w, h };
              x += w - over;
              return tile;
            });
            attempt(tiles, oi * 0.03, d);
          }
        }
        // téléphone : deux photos en escalier, plus grandes, dès qu'il y a un format paysage
        if (phone && n === 2 && set.some((q) => q.r > 1)) for (const flip of [0, 1]) for (const dip of [0.1, 0.16]) {
          const [a, b] = order.map((k) => set[k]), wa = a.r > 1 ? 0.88 : 0.6, wb = b.r > 1 ? 0.8 : 0.52;
          attempt([{ ...a, x: flip ? 1 - wa : 0, y: 0, w: wa, h: wa / a.r }, { ...b, x: flip ? 0 : 1 - wb, y: wa / a.r - dip, w: wb, h: wb / b.r }], oi * 0.03, 9);
        }
      }
      placed.push(...best.t);
      last = best.drop;
      side = 1 - side;
    }
    return placed;
  }
  let gridW = 0;
  function layoutGrid() {
    const grid = $("grid"), tiles = [...grid.querySelectorAll(".tile")];
    gridW = grid.clientWidth;
    if (!tiles.length) { grid.style.height = ""; return; }
    if (!gridW) return;
    const placed = scenes(shown, gridW < 700), px = (v) => Math.round(v * gridW) + "px";
    grid.style.height = px(Math.max(...placed.map((q) => q.y + q.h)));
    for (const q of placed) {
      const tile = tiles[q.i], im = tile.querySelector("img"), sizes = `auto, ${Math.ceil(q.w * gridW)}px`;
      Object.assign(tile.style, { left: px(q.x), top: px(q.y), width: px(q.w), height: px(q.h), zIndex: q.z + 3 });
      tile.classList.toggle("front", q.front);
      if (im.hasAttribute("src")) im.sizes = sizes; else setSrc(im, shown[q.i], sizes);
      if (im.complete && im.naturalWidth) tile.classList.add("in");
    }
  }
  new ResizeObserver(() => { if ($("grid").clientWidth !== gridW) layoutGrid(); }).observe($("grid"));

  // ── Plein écran ──
  const lb = $("lb");
  const canMorph = () => typeof document.startViewTransition === "function" && !still.matches;
  function show(i) {
    current = (i + shown.length) % shown.length;
    const p = shown[current];
    const im = $("lb-img");
    // dimensions connues avant le chargement : l'image ne saute pas en arrivant
    if (p.w && p.h) { im.width = p.w; im.height = p.h; } else { im.removeAttribute("width"); im.removeAttribute("height"); }
    // la vignette déjà chargée s'affiche en attendant la grande photo
    const small = $("grid").querySelector(`.tile[data-i="${current}"] img`);
    im.style.background = small && small.currentSrc ? `center / 100% 100% no-repeat url("${small.currentSrc}")` : "";
    im.src = p.url;
    im.alt = alt(p);
    const m = meta(p);
    const dl = $("lb-dl");
    const ext = p.sample ? "svg" : ((p.url.split("?")[0].match(/\.(\w+)$/) || [, "jpg"])[1]);
    dl.href = p.url;
    dl.download = `ShotbyS - ${(title(p) || "photo").replace(/[\\/:*?"<>|]+/g, "")}.${ext}`;
    const thumb = small || im;
    if (thumb.complete && thumb.naturalWidth) tint(thumb); else thumb.addEventListener("load", () => { if (shown[current] === p) tint(thumb); }, { once: true });
    strip();
    // voisines prêtes avant le geste
    for (const d of [1, -1]) { const n = shown[(current + d + shown.length) % shown.length]; if (n !== p) new Image().src = n.url; }
    $("lb-cap").innerHTML = `<strong>${esc(title(p))}</strong>${m ? " · " + m : ""} <span>(${current + 1}/${shown.length})</span>`;
  }
  // fond : la couleur moyenne de la photo, très assombrie
  const dab = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function tint(im) {
    try {
      dab.canvas.width = dab.canvas.height = 8;
      dab.drawImage(im, 0, 0, 8, 8);
      const d = dab.getImageData(0, 0, 8, 8).data, sum = [0, 0, 0];
      for (let i = 0; i < d.length; i++) if (i % 4 < 3) sum[i % 4] += d[i] / 64;
      const k = 34 / Math.max(...sum, 34);
      lb.style.backgroundColor = `rgb(${sum.map((v) => Math.round(v * k)).join(" ")})`;
    } catch { lb.style.backgroundColor = ""; }
  }
  // bande de vignettes
  let stripOf = null;
  function strip() {
    const box = $("lb-strip");
    if (stripOf !== shown) {
      stripOf = shown;
      box.innerHTML = shown.map((p, i) => `<button type="button" data-i="${i}" aria-label="${esc(t("tile.open", title(p)))}"><img alt="" decoding="async"></button>`).join("");
      [...box.children].forEach((b, i) => { b.style.setProperty("--r", ratio(shown[i]).toFixed(3)); setSrc(b.firstElementChild, shown[i], "90px"); });
    }
    box.hidden = shown.length < 2;
    [...box.children].forEach((b, i) => { if (i === current) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    const on = box.children[current];
    if (on && lb.open) box.scrollTo({ left: on.offsetLeft + on.offsetWidth / 2 - box.clientWidth / 2, behavior: still.matches ? "auto" : "smooth" });
  }
  $("lb-strip").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  // la vignette se transforme en photo plein écran (et inversement)
  function morph(from, to, change) {
    if (!canMorph() || !from) { change(); return; }
    from.style.viewTransitionName = "photo";
    document.documentElement.classList.add("vt");
    const vt = document.startViewTransition(() => { from.style.viewTransitionName = ""; change(); if (to()) to().style.viewTransitionName = "photo"; });
    vt.finished.finally(() => { const el = to(); if (el) el.style.viewTransitionName = ""; document.documentElement.classList.remove("vt"); });
  }
  let opener = null;
  function open(i, list, fromImg) {
    if (list) shown = list;
    opener = fromImg;
    morph(fromImg, () => $("lb-img"), () => { if (!lb.open) lb.showModal(); show(i); });
  }
  function closeLb() {
    const tileImg = $("grid").querySelector(`.tile[data-i="${current}"] img`);
    const inView = tileImg && (() => { const r = tileImg.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })();
    morph(lb.open ? $("lb-img") : null, () => (inView ? tileImg : null), () => lb.close());
  }

  // ── Événements ──
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.cat === cat) return;
    cat = b.dataset.cat;
    renderFilters();
    if (canMorph()) document.startViewTransition(renderGrid); else renderGrid();
  });
  // retient la taille de chaque photo chargée, pour le plein écran et les rangées
  $("grid").addEventListener("load", (e) => {
    const tile = e.target.closest?.(".tile");
    if (!tile) return;
    tile.classList.add("in");
    const p = shown[+tile.dataset.i];
    if (p && !p.w && e.target.naturalWidth) {
      p.w = e.target.naturalWidth; p.h = e.target.naturalHeight;
      layoutGrid();
    }
  }, true);
  $("grid").addEventListener("click", (e) => {
    const b = e.target.closest(".tile");
    if (b) open(+b.dataset.i, null, b.querySelector("img"));
  });
  $("lb-close").addEventListener("click", closeLb);
  $("lb-prev").addEventListener("click", () => show(current - 1));
  $("lb-next").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (dragged) { dragged = false; return; } if (e.target === lb || e.target.classList.contains("lb-fig")) closeLb(); });
  lb.addEventListener("cancel", (e) => { e.preventDefault(); closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  // Glisser : la photo suit le doigt, puis part dans le sens du geste ou revient en place
  const pic = $("lb-img");
  let drag = null, dragged = false, slide = null;
  const at = (x) => { pic.style.translate = x ? `${x}px 0` : ""; };
  const glide = (from, to, ms) => {
    slide = pic.animate({ translate: [`${from}px 0`, `${to}px 0`] }, { duration: still.matches ? 0 : ms, easing: "cubic-bezier(.23, 1, .32, 1)" });
    return slide.finished;
  };
  pic.draggable = false;
  lb.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (!e.isPrimary) { drag = null; at(0); return; } // deuxième doigt : zoom
    if (e.button || e.target.closest("button, a, .strip") || shown.length < 2) return;
    slide?.cancel();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, t: e.timeStamp, v: 0 };
  });
  lb.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
      dragged = true;
      lb.setPointerCapture(e.pointerId);
    }
    drag.v = (dx - drag.dx) / Math.max(1, e.timeStamp - drag.t);
    drag.dx = dx; drag.t = e.timeStamp;
    at(dx);
  });
  async function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { dx, v, t: last } = drag, speed = e.timeStamp - last > 80 ? 0 : v;
    drag = null;
    if (!dragged) return;
    at(0);
    const far = innerWidth, go = e.type === "pointerup" && (Math.abs(dx) > far * 0.25 || (Math.abs(speed) > 0.4 && speed * dx > 0));
    if (!go) { glide(dx, 0, 260).catch(() => {}); return; }
    const dir = Math.sign(dx);
    try { await glide(dx, dir * far, 180); } catch { /* repris au vol */ }
    if (!lb.open) return;
    show(current - dir);
    if (!drag) glide(-dir * far * 0.35, 0, 320).catch(() => {});
  }
  lb.addEventListener("pointerup", release);
  lb.addEventListener("pointercancel", release);

  // ── Séances et contact ──
  $("svc").addEventListener("click", (e) => {
    const a = e.target.closest("a[data-svc]");
    if (!a) return;
    $("f-subject").selectedIndex = +a.dataset.svc;
  });
  $("ways").addEventListener("click", async (e) => {
    const b = e.target.closest("#copy-mail");
    if (!b) return;
    try { await navigator.clipboard.writeText(SITE.email); b.textContent = t("f.copied"); setTimeout(() => { b.textContent = t("f.copy"); }, 2000); }
    catch { location.href = "mailto:" + SITE.email; }
  });
  const form = $("form");
  const CHECKS = [
    ["f-name", (v) => v.length > 0, "f.err.name"],
    ["f-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "f.err.email"],
    ["f-msg", (v) => v.length > 1, "f.err.msg"],
  ];
  function check(id) {
    const [, ok, msg] = CHECKS.find((c) => c[0] === id);
    const el = $(id), good = ok(el.value.trim());
    el.setAttribute("aria-invalid", !good);
    $(id + "-err").textContent = good ? "" : t(msg);
    return good;
  }
  form.addEventListener("focusout", (e) => { if (e.target.getAttribute("aria-invalid")) check(e.target.id); });
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") check(e.target.id); });
  // Envoi direct par Web3Forms ; en cas d'échec, le message reste dans le formulaire et l'adresse s'affiche
  let sending = false;
  function formState(kind, text) {
    const done = $("f-done");
    done.className = "done" + (kind === "bad" ? " bad" : "");
    done.textContent = text;
    if (kind === "bad") {
      const a = document.createElement("a");
      a.href = "mailto:" + SITE.email;
      a.textContent = SITE.email;
      done.append(" ", a);
    }
  }
  function clearForm() {
    form.reset();
    for (const [id] of CHECKS) { $(id).removeAttribute("aria-invalid"); $(id + "-err").textContent = ""; }
  }
  async function sendForm(data) {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", signal: stop.signal, referrerPolicy: "strict-origin-when-cross-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const j = await r.json();
      return r.ok && j.success === true;
    } catch { return false; } finally { clearTimeout(timer); }
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    const bad = CHECKS.map((c) => c[0]).filter((id) => !check(id));
    if (bad.length) { formState("", ""); $(bad[0]).focus(); return; }
    const v = (id) => $(id).value.trim();
    const date = v("f-date") ? new Date(v("f-date") + "T12:00").toLocaleDateString(LANG + "-CH", { day: "numeric", month: "long", year: "numeric" }) : "";
    const body = [v("f-msg"), "", "—", `${t("mail.from")} : ${v("f-name")}`, `${t("mail.reply")} : ${v("f-email")}`, date && `${t("f.date")} : ${date}`].filter((x) => x !== "").join("\n");
    const subject = t("mail.subject", v("f-subject"));
    if (!SITE.formulaire) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    if ($("f-bot").checked) { formState("bad", t("f.fail")); return; } // robot : jamais de faux « Merci »
    const btn = $("f-send");
    sending = true;
    btn.setAttribute("aria-disabled", "true");
    btn.textContent = t("f.sending");
    formState("", "");
    const ok = await sendForm({ access_key: SITE.formulaire, subject, from_name: "ShotbyS", name: v("f-name"), email: v("f-email"), message: body });
    sending = false;
    btn.removeAttribute("aria-disabled");
    btn.textContent = t("f.send");
    if (ok) clearForm();
    formState(ok ? "ok" : "bad", t(ok ? "f.ok" : "f.fail"));
  });

  // ── Éditeur « Modifier le site » ──
  const ed = $("ed");
  const FIELDS = [["titre", "Titre", ""], ["categorie", "Catégorie", ""], ["lieu", "Lieu", ""], ["annee", "Année", ""], ["src", "Fichier", "wide"]];

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ site: SITE, photos: PHOTOS })); } catch { /* rien */ }
    $("ed-code").value = codeText();
  }
  function refresh() {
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

// Vos séances et tirages. prix vide = « Prix sur demande ».
const SERVICES = ${JSON.stringify(SVC, null, 2)};
`;
  }
  function openEditor() {
    renderEditor();
    $("ed-msg").textContent = "";
    if (!ed.open) ed.showModal();
  }

  // Ouvrir l'éditeur recharge la page à l'adresse #edition, pour reprendre le brouillon
  $("ed-open").addEventListener("click", () => {
    if (location.hash === "#edition") openEditor(); else location.hash = "#edition";
  });
  addEventListener("hashchange", () => { if (location.hash === "#edition") location.reload(); });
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
