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
One family, Archivo (variable weight 100–900, width 62–125 %), self-hosted in `fonts/`.
- Display (`--wide`, width 125 %, uppercase): name 800 at clamp(32px, 5.6vw, 92px); section titles 700 at clamp(28px, 4.2vw, 52px); panel titles 700 at 17–32px. Capitals stop there.
- Service names and "Comment ça se passe": normal width, sentence case, 600 at 21–28px.
- Text (`--text`, normal width): body 17px/1.6, leads 18px, labels 14–15px.
- Metric-matched fallbacks (`Archivo Fallback`, `Archivo Wide Fallback`) keep text still while the font loads.

## Layout
- Gutter `--pad: max(5vw, 18px)`; sections 64–112px vertical padding; square corners everywhere. Photos run edge to edge, `--gap` (4–8px) between them.
- Opening (`.collage`, when there are exactly three categories; otherwise a plain grid): the name spans the page and crosses the top of the main photo, ink outside and off-white on the photo (`#sig-on` is a clipped copy). The two other panels sit on the main photo's edges. On phones the name takes two lines, then line and booking button below the photos. Panels stay dark in the light theme.
- Wide photo (`photoPleine` in `photos.js`) before Contact; on computers the form overlaps its edge.
- Gallery: overlapping collage, no crop. `scenes()` groups photos by three (two on phones), tries every arrangement and keeps the one that leaves subjects visible (`sujet` in `photos.js`), shows a clear corner and wastes least space. Front photos are cut out by a line in the page colour. Scenes alternate between the left and right edge.
- Séances: rows, not cards (photo · name · text and price · arrow; two columns on tablets, stacked on phones). Photo set by `photo` in `SERVICES`; `tirage: true` shows it as a print with a white margin. Whole row links to the form and preselects the subject.
- About and Contact: 5/6 split, single column under 900px. The portrait touches the left edge and fills its section.

## Motion
- Opening (the one authored moment): name rises out of a mask, panels unveil top-down one after the other (80ms apart).
- Panels: photos of each category crossfade (1.2s), one panel at a time every 2.4s; stops off screen, in background tabs and with the pause button.
- Gallery: front photos drift 18px on scroll (computers only, CSS `view()` timeline); the photo under the cursor or focus comes to the front.
- Gallery → full screen: the tile morphs into the viewer and back (View Transitions, 0.42s); filters crossfade the same way.
- Full screen: background takes a dark tint of the photo; the photo follows the finger and leaves in the direction of the swipe; thumbnail strip below.
- Images fade in as they load. Menu (phones) wipes down with a 40ms link stagger.
- `prefers-reduced-motion`: everything off, panels stay on their first photo.

## Components
`.btn` (accent fill) and `.btn.ghost` (outline on photo); `.ico` 48px round tool buttons; `.lang` menu; `.field` inputs 52px, accent border on focus, `aria-invalid` errors under the field.

## Assets and provenance
- `img/logo-*.png`, favicons: the owner's camera logo (supplied by the owner, recoloured).
- `img/partage.jpg`: share image composed from the owner's logo.
- Gallery images: drawn in code (`app.js`, `scene()`) as stand-ins until the owner's photos are added in `photos.js`.
- No stock or AI imagery ships.
