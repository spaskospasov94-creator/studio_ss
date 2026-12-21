---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["confidentialite.html"]
---

# Surface: home page (index.html) and legal page

Scope: whole-site redesign of shotbys.art (home + confidentialite.html + new 404.html).
Mode: Experience (portfolio; the work leads, chrome recedes).
Audience and job: see PRODUCT.md. Visitors browse photos; some ask for a shoot or a print.
Proof: only the owner's photos (12 drawn samples until real photos arrive). No testimonials, prices, clients.
Constraints: static, strict CSP (no inline style/script), four languages, owner editor (#edition), 10 MB hosting.
Open decisions: real prices, Instagram username, portrait photo and About text (owner to supply).

## Direction contract

THESIS: The photograph is the page. A cinematic dark portfolio at the polish of Chris Burkard and the best Squarespace photographer templates; it refuses the template feel by being exact: one confident type voice, real motion on the images only, and nothing that competes with the photos.

OWN-WORLD: Warm near-black ground (not pure black), off-white ink, one ember accent kept for actions and focus only. One grotesk family in two widths: expanded uppercase for the name and section titles, normal width for reading. Square-cornered images, hairline dividers, generous black space. Rows and lists instead of card grids.

STORY: The visitor lands inside a full-screen photo, learns in one line who shot it and what he shoots, browses the gallery by subject, opens a photo full screen, then sees what he can book (services, prices on request) and writes to him through a short form that opens their own mail app.

FIRST VIEWPORT: Full-bleed photo at 100svh with a slow crossfade between the first four photos; transparent header over it; bottom-left the name in expanded uppercase at display scale, the signature beneath, and two actions (view the work, primary; book a shoot, secondary). Photo caption bottom-right.

FORM: The usual (canon): standard dark photographer portfolio played straight, chosen by the user. seed: none (pinned) "The usual" (user chose the standing exit; craft bar "Chris Burkard, Squarespace templates").

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: opening a gallery photo morphs it from its tile into the full-screen viewer (View Transitions), and back on close.
Motion grammar: hero crossfade (6 s, slow scale 1.06 to 1), images fade up once as they load, everything else still; reduced motion removes all of it.
