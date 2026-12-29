# ShotbyS design system

The dark photographer portfolio, done straight: the photograph is the page. Chrome recedes; one confident type voice; motion only on images.

## Colour
| Token | Value | Use |
|---|---|---|
| `--bg` | #0d0c0b | warm near-black page |
| `--panel` | #161412 | Séances band, image placeholders, inputs |
| `--raise` | #1f1c19 | focused input, menu hover |
| `--ink` | #f2eee8 | text |
| `--soft` | #cfc8bf | secondary text |
| `--muted` | #a8a198 | labels, notes (7.6:1 on bg) |
| `--line` | #2b2723 | hairlines |
| `--accent` | #ff6a3d | ember: primary button, focus ring, active filter, selection. Nothing decorative. |
| `--err` | #ffb09e | form errors |

## Type
Two voices. Archivo (variable weight 100–900, width 62–125 %) for the name and the interface; Alegreya (`--voice`, weight 400–900, drawn with a pen) for everything Spasko says. Both self-hosted in `fonts/`.
- Name (`--wide`, width 125 %, uppercase 800, clamp(32px, 5.6vw, 92px)): the only capitals on the site.
- Section titles: Alegreya 700, sentence case, clamp(38px, 4.8vw, 68px). Panel titles 23–44px. Statements (opening line, steps, about) 500 at 19–27px.
- Text (`--text`, normal width): body 17px/1.6, leads 18px, labels 14–15px.
- Metric-matched fallbacks (`Archivo Fallback`, `Archivo Wide Fallback`) keep text still while the font loads.

## Layout
- Gutter `--pad: max(5vw, 18px)`; sections 64–112px vertical padding; square corners everywhere. Photos run edge to edge, `--gap` (4–8px) between them.
- Opening: name, line and booking button, then category panels: a large one on the left, two stacked on the right (single column on phones, first one taller); title and keywords bottom-left on a dark gradient. Panels stay dark in the light theme.
- Gallery: overlapping collage, no crop. `scenes()` groups photos by three (two on phones), tries every arrangement and keeps the one that leaves subjects visible (`sujet` in `photos.js`), shows a clear corner and wastes least space. Front photos are cut out by a line in the page colour. Scenes alternate between the left and right edge.
- Séances: two staggered columns, each photo in its own format (one on phones), no repeated price line: `prix` shows only when filled in. `tirage: true` shows the photo as a white-bordered print, tilted 2 degrees. The whole block links to the form and preselects the subject. The steps are told in one paragraph, never numbered.
- Texts speak in the first person; no data tables or label/value lists on the home page. `typo()` in `i18n.js` handles apostrophes and French spaces.
- About and Contact: 5/6 split, single column under 900px. The portrait touches the left edge and fills its section.

## Motion
- Opening (the one authored moment, about 2s): the name widens like a zoom (Archivo width 62 → 125 %) while the main photo opens as a seven-blade aperture, ember first, photo as soon as it is loaded (`iris()`, `opening()` in `app.js`); the two other panels slide in from the right, captions follow.
- Scroll: titles and texts rise once, session photos unveil from below, the print is laid down and settles at its tilt (`.rev` → `.seen`). Without script nothing is hidden.
- Panels: the shown photo advances slowly (1 → 1.06 in 8s); photos of each category crossfade (1.2s), one panel at a time every 2.4s; stops off screen, in background tabs and with the pause button.
- Gallery: front photos drift 18px on scroll (computers only, CSS `view()` timeline); the photo under the cursor or focus comes to the front.
- Gallery → full screen: the tile morphs into the viewer and back (View Transitions, 0.42s); filters crossfade the same way.
- Images fade in as they load. Menu (phones) wipes down with a 40ms link stagger.
- `prefers-reduced-motion`: everything off, panels stay on their first photo.

## Components
`.btn` (accent fill) and `.btn.ghost` (outline on photo); `.ico` 48px round tool buttons; `.lang` menu; `.field` inputs 52px, a single line below, accent on focus, `aria-invalid` errors under the field.

## Assets and provenance
- `img/logo-*.png`, favicons: the owner's camera logo (supplied by the owner, recoloured).
- `img/partage.jpg`: share image composed from the owner's logo.
- Gallery images: drawn in code (`app.js`, `scene()`) as stand-ins until the owner's photos are added in `photos.js`.
- No stock or AI imagery ships.
