# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Visitors discovering Spasko Spasov's photography (friends, followers, people in Switzerland and abroad) who want to look at the work.
- Prospective clients deciding whether to book a shoot: portraits, couples, families, events (birthdays, parties, gatherings; no weddings), businesses.
- People who would like a print of a photo.
Visitors read the site in French, English, German or Italian, mostly on phones.

## Product Purpose
ShotbyS (shotbys.art) is the personal portfolio of Spasko Spasov, a photographer based in Froideville, Switzerland. Portfolio first: show the work well. It must also make it easy to ask for a shoot or a print. Success: visitors browse the photos, and the ones who want something write to him.

## Positioning
One person's eye across family and children, maternity and newborns, events, and travel and architecture. Swiss-based, available in four languages, direct contact with the photographer himself (no agency, no booking platform).

## Operating Context
- Static site hosted at Infomaniak (Swiss hosting, 10 MB plan), uploaded by hand as a ZIP in the Web FTP. No server code, no database, no third-party services.
- Strict Content Security Policy: same-origin scripts, styles and fonts only; no inline styles or scripts.
- Content lives in `photos.js` (site settings and photo list). Translations in `i18n.js` (fr, en, de, it); per-field translations use `_en`, `_de`, `_it` suffixes.
- An owner-only editor opens with `#edition`; it only changes the owner's own browser.

## Capabilities and Constraints
- Gallery with categories, full-screen viewer with keyboard and swipe, download button per photo.
- Visitors may not upload anything; only the owner adds photos.
- Contact is by e-mail: a contact form must open the visitor's own e-mail app pre-filled (mailto), so nothing is stored or sent by the site.
- Services: offered shoot types (portraits and families, events and birthdays, series and personal projects, prints). **No weddings: the owner does not shoot them, never mention or offer them.** **Prices: not given yet, show "on request"** until the owner provides real prices.
- Instagram: **username not given yet**; the link stays hidden until set in `photos.js`.
- About: portrait provided (`photos/portrait-spasko-spasov.jpg`); **personal text not provided yet**; use a clearly temporary placeholder.
- Privacy and legal page (Swiss nLPD and GDPR) must stay accurate to what the site does.

## Brand Commitments
- Standing preference (chosen 21 Dec 2026): the familiar dark photographer portfolio, played straight at full craft. Quality bar: Chris Burkard's site and the best Squarespace photographer templates. Must not feel plain, busy, commercial or slow.
- Must keep: the four languages (fr, en, de, it).
- Name: ShotbyS. Logo: the owner's orange-line camera with an "S" inside, and the SHOTBYS wordmark (variant C: "BY" muted, last "S" in the accent colour). Accent currently coral #ff6b4a on night blue.
- Voice: warm, simple, personal, first person ("I"), welcoming.
- Signature: "Photographies de Spasko Spasov".

## Evidence on Hand
- No real photos yet: 12 drawn sample images stand in until the owner adds his photos.
- No testimonials, client list, awards, press or prices exist. Do not invent any.

## Product Principles
1. The photograph leads; the interface steps back.
2. Every visitor should find a clear, low-effort way to write to Spasko.
3. Nothing leaves the visitor's browser: no tracking, no external services.
4. Four languages, equally complete.
5. Easy for the owner to update by editing one file.

## Accessibility & Inclusion
Keyboard and screen-reader friendly, reduced-motion respected, readable contrast, touch targets of at least 44 px.
