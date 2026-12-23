// ShotbyS : les textes du site en français, anglais, allemand et italien.
// La langue vient de l'adresse (?lang=en), sinon du dernier choix du visiteur,
// sinon de la langue de son navigateur, sinon le français.
// Pour un texte de photos.js, ajoutez _en, _de ou _it au nom du champ
// (ex. titre_en: "Low Tide") ; sans traduction, le texte français s'affiche.

const LANGS = { fr: "Français", en: "English", de: "Deutsch", it: "Italiano" };

const I18N = {
  fr: {
    "nav.aria": "Navigation principale",
    "nav.gallery": "Galerie", "nav.about": "À propos", "nav.contact": "Contact",
    "mark.aria": "ShotbyS, retour en haut",
    "lang.aria": "Langue",
    "hello.day": "Bonjour et bienvenue", "hello.night": "Bonsoir et bienvenue",
    "sig.default": "Photographies",
    "welcome.default": "Merci de passer par ici. Toutes les photos de ce portfolio ont été prises par moi : prenez votre temps, ouvrez celles qui vous parlent, et n'hésitez pas à m'écrire.",
    "count": (n, c) => `${n} photographie${n > 1 ? "s" : ""} · ${c} série${c > 1 ? "s" : ""}`,
    "btn.discover": "Découvrir la galerie", "btn.contact": "Me contacter",
    "feature.aria": "Ouvrir la photo mise en avant",
    "gallery.title": "Galerie", "filters.aria": "Filtrer par catégorie",
    "cat.all": "Toutes", "cat.Portraits & familles": "Portraits & familles", "cat.Séries & projets perso": "Séries & projets perso", "cat.Événements & anniversaires": "Événements & anniversaires",
    "kw.Portraits & familles": "enfants · couples · maternité · nouveau-né", "kw.Événements & anniversaires": "fêtes · repas · rencontres", "kw.Séries & projets perso": "lieux · architecture · voyage · créations",
    "cat.Paysage": "Paysage", "cat.Mer": "Mer", "cat.Ville": "Ville", "cat.Nature": "Nature", "cat.Extérieur": "Extérieur", "cat.Street": "Street",
    "grid.empty": "Aucune photo dans cette catégorie.",
    "tile.open": (t) => `Ouvrir « ${t} »`,
    "about.title": "À propos",
    "about.default": "Chaque image de ce site est un moment que j'ai eu envie de garder et de partager : une lumière, un lieu, une atmosphère. Merci de prendre le temps de les regarder. Bonne visite !",
    "contact.title": "Contact",
    "contact.lead": "Une question, un projet, l'envie d'un tirage, ou simplement envie de dire bonjour ? Écrivez-moi, je vous répondrai avec plaisir.",
    "foot.privacy": "Confidentialité et mentions légales", "foot.top": "Haut de page",
    "copy": (name) => `© ${new Date().getFullYear()} ${name} · Tous droits réservés`,
    "lb.aria": "Photo en plein écran", "lb.download": "Télécharger la photo", "lb.download.short": "Télécharger",
    "lb.close": "Fermer", "lb.prev": "Photo précédente", "lb.next": "Photo suivante",
    "nav.work": "Galerie", "nav.services": "Séances",
    "menu.open": "Menu", "menu.close": "Fermer le menu",
    "hero.sub": (v) => `Photographe${v ? " à " + v : ""}. Famille, maternité, événements et architecture.`,
    "btn.work": "Voir les photos", "btn.book": "Réserver une séance",
    "hero.pause": "Mettre le diaporama en pause", "hero.play": "Relancer le diaporama",
    "services.title": "Séances et tirages",
    "services.lead": "Chaque projet est différent, du petit portrait à la grande fête. Décrivez-moi votre idée : je vous propose un prix adapté à l'ampleur du projet.",
    "steps.title": "Comment ça se passe",
    "steps.1.t": "Vous m'écrivez", "steps.1.p": "Racontez-moi votre idée, avec une date si vous en avez une.",
    "steps.2.t": "Je vous fais une offre", "steps.2.p": "Le prix dépend de l'ampleur du projet. Vous le connaissez avant de vous décider.",
    "steps.3.t": "On prépare la séance", "steps.3.p": "Le lieu, le moment et le nombre de photos se décident ensemble.",
    "steps.4.t": "Vous recevez vos photos", "steps.4.p": "Je les trie, je les retouche et je vous les envoie dans le délai convenu.",
    "price.ask": "Prix sur demande", "service.ask": "Demander",
    "about.where": "Lieu", "about.what": "Je photographie", "about.subjects": "Famille, maternité, événements et architecture",
    "about.find": "Ailleurs",
    "contact.write": "Écrivez-moi",
    "f.name": "Votre nom", "f.email": "Votre e-mail", "f.subject": "Sujet", "f.date": "Date souhaitée", "f.optional": "facultatif",
    "f.msg": "Votre message", "f.other": "Autre chose", "f.send": "Envoyer ma demande",
    "f.note": "Votre demande m'arrive par e-mail, via le service Web3Forms.", "f.privacy": "Confidentialité",
    "f.err.name": "Indiquez votre nom.", "f.err.email": "Indiquez une adresse e-mail valide, par exemple nom@exemple.ch.", "f.err.msg": "Écrivez quelques mots sur votre demande.",
    "f.sending": "Envoi en cours…", "f.ok": "Merci ! Votre demande est bien envoyée. Je vous réponds dès que possible.",
    "f.fail": "L'envoi n'a pas fonctionné. Votre message est toujours là : réessayez, ou écrivez-moi à",
    "f.copy": "Copier l'adresse", "f.copied": "Adresse copiée",
    "mail.subject": (s) => `Demande via ShotbyS : ${s}`, "mail.from": "Nom", "mail.reply": "Répondre à",
    "nf.title": "Cette page n'existe pas", "nf.text": "Le lien est peut-être ancien ou mal recopié. Les photos, elles, sont toujours là.", "nf.back": "Retour aux photos",
    "theme.light": "Passer en mode clair", "theme.dark": "Passer en mode sombre",
    "meta.title": "Photographe à Froideville, près de Lausanne · Spasko Spasov",
    "meta.desc": "Photographe à Froideville, près de Lausanne : portraits, familles, maternité, nouveau-nés, événements et anniversaires. Portfolio de Spasko Spasov.",
    "legal.title": "Confidentialité et mentions légales",
    "legal.back": "Retour au site", "legal.home.aria": "ShotbyS, accueil",
  },

  en: {
    "nav.aria": "Main navigation",
    "nav.gallery": "Gallery", "nav.about": "About", "nav.contact": "Contact",
    "mark.aria": "ShotbyS, back to top",
    "lang.aria": "Language",
    "hello.day": "Hello and welcome", "hello.night": "Good evening and welcome",
    "sig.default": "Photographs",
    "welcome.default": "Thank you for stopping by. Every photo in this portfolio was taken by me: take your time, open the ones that speak to you, and feel free to write to me.",
    "count": (n, c) => `${n} photograph${n > 1 ? "s" : ""} · ${c} series`,
    "btn.discover": "Explore the gallery", "btn.contact": "Get in touch",
    "feature.aria": "Open the featured photo",
    "gallery.title": "Gallery", "filters.aria": "Filter by category",
    "cat.all": "All", "cat.Portraits & familles": "Portraits & families", "cat.Séries & projets perso": "Series & personal projects", "cat.Événements & anniversaires": "Events & birthdays",
    "kw.Portraits & familles": "children · couples · maternity · newborn", "kw.Événements & anniversaires": "parties · dinners · gatherings", "kw.Séries & projets perso": "places · architecture · travel · creative",
    "cat.Paysage": "Landscape", "cat.Mer": "Sea", "cat.Ville": "City", "cat.Nature": "Nature", "cat.Extérieur": "Outdoors", "cat.Street": "Street",
    "grid.empty": "No photos in this category.",
    "tile.open": (t) => `Open “${t}”`,
    "about.title": "About",
    "about.default": "Every image on this site is a moment I wanted to keep and share: a light, a place, an atmosphere. Thank you for taking the time to look at them. Enjoy your visit!",
    "contact.title": "Contact",
    "contact.lead": "A question, a project, a print you'd like, or simply want to say hello? Write to me, I'll be happy to reply.",
    "foot.privacy": "Privacy and legal notice", "foot.top": "Back to top",
    "copy": (name) => `© ${new Date().getFullYear()} ${name} · All rights reserved`,
    "lb.aria": "Full-screen photo", "lb.download": "Download the photo", "lb.download.short": "Download",
    "lb.close": "Close", "lb.prev": "Previous photo", "lb.next": "Next photo",
    "nav.work": "Gallery", "nav.services": "Sessions",
    "menu.open": "Menu", "menu.close": "Close the menu",
    "hero.sub": (v) => `Photographer${v ? " in " + v : ""}. Family, maternity, events and architecture.`,
    "btn.work": "View the photos", "btn.book": "Book a session",
    "hero.pause": "Pause the slideshow", "hero.play": "Play the slideshow",
    "services.title": "Sessions and prints",
    "services.lead": "Every project is different, from a small portrait to a big party. Tell me your idea and I'll suggest a price that fits the size of the project.",
    "steps.title": "How it works",
    "steps.1.t": "You write to me", "steps.1.p": "Tell me about your idea, with a date if you have one.",
    "steps.2.t": "I send you a quote", "steps.2.p": "The price depends on the size of the project. You know it before you decide.",
    "steps.3.t": "We plan the session", "steps.3.p": "We decide together on the place, the time and the number of photos.",
    "steps.4.t": "You receive your photos", "steps.4.p": "I select them, edit them and send them to you within the agreed time.",
    "price.ask": "Price on request", "service.ask": "Ask",
    "about.where": "Based in", "about.what": "I photograph", "about.subjects": "Family, maternity, events and architecture",
    "about.find": "Elsewhere",
    "contact.write": "Write to me",
    "f.name": "Your name", "f.email": "Your e-mail", "f.subject": "Subject", "f.date": "Preferred date", "f.optional": "optional",
    "f.msg": "Your message", "f.other": "Something else", "f.send": "Send my request",
    "f.note": "Your request reaches me by e-mail, through the Web3Forms service.", "f.privacy": "Privacy",
    "f.err.name": "Enter your name.", "f.err.email": "Enter a valid e-mail address, for example name@example.com.", "f.err.msg": "Write a few words about your request.",
    "f.sending": "Sending…", "f.ok": "Thank you! Your request has been sent. I'll reply as soon as possible.",
    "f.fail": "Sending didn't work. Your message is still here: try again, or write to me at",
    "f.copy": "Copy the address", "f.copied": "Address copied",
    "mail.subject": (s) => `Request via ShotbyS: ${s}`, "mail.from": "Name", "mail.reply": "Reply to",
    "nf.title": "This page doesn't exist", "nf.text": "The link may be old or mistyped. The photos are still here.", "nf.back": "Back to the photos",
    "theme.light": "Switch to light mode", "theme.dark": "Switch to dark mode",
    "meta.title": "Photographer near Lausanne, Switzerland · Spasko Spasov",
    "meta.desc": "Photographer in Froideville near Lausanne, Switzerland: portraits, families, maternity, newborns, events and birthdays. Portfolio of Spasko Spasov.",
    "legal.title": "Privacy and legal notice",
    "legal.back": "Back to the site", "legal.home.aria": "ShotbyS, home",
    "legal.notice": "This is a translation provided for convenience. In case of doubt, the French version prevails.",
    "legal.intro": "In short: this site sets <strong>no cookies</strong>, uses <strong>no analytics</strong> or advertising, and loads <strong>no external services</strong> when you browse it. Only if you send the contact form does your request go through the <strong>Web3Forms</strong> service, which forwards it to me by e-mail. The typeface is hosted on the site itself.",
    "legal.updated": "Last updated: 23 December 2026",
    "toc.aria": "Contents",
    "toc.editeur": "Publisher", "toc.donnees": "Data processed", "toc.droits": "Your rights", "toc.photos": "Photos and copyright", "toc.securite": "Security",
    "legal.editeur.h2": "Publisher and data controller",
    "legal.dt.resp": "Controller", "legal.dt.addr": "Address", "legal.dt.contact": "Contact",
    "legal.host": `<h3>Hosting and domain name</h3>
    <p>Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (Geneva), Switzerland. The site and its data are hosted in Switzerland.</p>`,
    "legal.donnees": `<h2>Data processed</h2>
    <p>This policy applies under the revised Swiss Federal Act on Data Protection (FADP) and, for visitors located in the European Union, under the General Data Protection Regulation (GDPR).</p>
    <h3>Host's technical logs</h3>
    <p>On every visit, the server of the host Infomaniak automatically records technical data in logs: your IP address, the date and time, the page requested and the type of browser. These logs are used only for the security and proper operation of the site, are kept for a limited time and stay in Switzerland. I do not use them to track or identify visitors. To learn more, see Infomaniak's privacy policy at <a href="https://www.infomaniak.com/en" rel="noopener noreferrer" target="_blank">infomaniak.com</a>.</p>
    <p>Legal basis (GDPR): legitimate interest in providing a safe and available website (Art. 6(1)(f)).</p>
    <h3>When you contact me</h3>
    <p>When you send the contact form, your name, e-mail address, subject, preferred date and message are sent over an encrypted connection to the <a href="https://web3forms.com/" rel="noopener noreferrer" target="_blank">Web3Forms</a> service, which forwards them to my mailbox. That provider also receives technical data such as your IP address, may keep requests for a limited time and may process them outside Switzerland and the European Union. If you prefer, write to me directly by e-mail: the form is optional.</p>
    <p>Whether you use the form, e-mail or a message, I use your name, your address and the content of your message only to reply to you and, where relevant, to prepare a service. This data is neither sold nor passed on to any other third party. I delete it when it is no longer needed, subject to legal retention obligations (for example accounting).</p>
    <p>Legal basis (GDPR): pre-contractual measures or performance of a contract (Art. 6(1)(b)), otherwise legitimate interest in answering your request (Art. 6(1)(f)).</p>
    <h3>Links to other sites</h3>
    <p>The link to Instagram takes you away from this site. Meta's privacy policy then applies. No data is sent to Instagram unless you click that link.</p>
    <h3>Cookies and browser storage</h3>
    <p>No cookies are used. Your choice of language and of light or dark mode is remembered in your browser's local storage so the site opens the same way next time; it is never sent anywhere. The editing tool, reserved for the site owner, saves its own changes in the local storage of the owner's browser.</p>`,
    "legal.droits": `<h2>Your rights</h2>
    <p>You may at any time request access to your data, its correction or its deletion. You may also request the restriction of processing, object to it, or receive your data in a common format (portability). Write to me at the address given above. I reply within 30 days.</p>
    <p>You may also contact the <a href="https://www.edoeb.admin.ch/en" rel="noopener noreferrer" target="_blank">Federal Data Protection and Information Commissioner (FDPIC)</a> in Switzerland, or the data protection authority of your country of residence in the European Union.</p>`,
    "legal.photos": `<h2>Photos and copyright</h2>
    <p>All photographs on this site are original works protected by the Swiss Copyright Act (CopA) and by international conventions. <strong>Any reproduction, distribution, modification or commercial use without prior written permission is prohibited</strong>, including on social media and for training artificial intelligence systems. Downloading a photo for your own private viewing is welcome. For a licence or a print, contact me.</p>
    <h3>Personality rights</h3>
    <p>People who can be recognised in the photos have agreed to their publication. If you recognise yourself in an image and would like it removed, write to me: the photo will be taken down promptly.</p>`,
    "legal.securite": `<h2>Security</h2>
    <p>The site is served only over HTTPS (encrypted connection), with strict security headers. A content security policy prevents any script, font or resource from another site from loading, and the site cannot be displayed inside another site's frame. The site collects no passwords and no payments.</p>`,
    "legal.modifs": `<h2>Changes</h2>
    <p>This policy may be updated. The date of the latest update appears at the top of the page.</p>`,
  },

  de: {
    "nav.aria": "Hauptnavigation",
    "nav.gallery": "Galerie", "nav.about": "Über mich", "nav.contact": "Kontakt",
    "mark.aria": "ShotbyS, nach oben",
    "lang.aria": "Sprache",
    "hello.day": "Hallo und willkommen", "hello.night": "Guten Abend und willkommen",
    "sig.default": "Fotografien",
    "welcome.default": "Schön, dass Sie hier sind. Alle Fotos in diesem Portfolio habe ich selbst aufgenommen: Nehmen Sie sich Zeit, öffnen Sie die Bilder, die Sie ansprechen, und schreiben Sie mir gerne.",
    "count": (n, c) => `${n} ${n > 1 ? "Fotografien" : "Fotografie"} · ${c} ${c > 1 ? "Serien" : "Serie"}`,
    "btn.discover": "Zur Galerie", "btn.contact": "Kontakt aufnehmen",
    "feature.aria": "Hervorgehobenes Foto öffnen",
    "gallery.title": "Galerie", "filters.aria": "Nach Kategorie filtern",
    "cat.all": "Alle", "cat.Portraits & familles": "Porträts & Familien", "cat.Séries & projets perso": "Serien & eigene Projekte", "cat.Événements & anniversaires": "Anlässe & Geburtstage",
    "kw.Portraits & familles": "Kinder · Paare · Schwangerschaft · Neugeborene", "kw.Événements & anniversaires": "Feste · Essen · Treffen", "kw.Séries & projets perso": "Orte · Architektur · Reisen · Kreatives",
    "cat.Paysage": "Landschaft", "cat.Mer": "Meer", "cat.Ville": "Stadt", "cat.Nature": "Natur", "cat.Extérieur": "Draussen", "cat.Street": "Street",
    "grid.empty": "Keine Fotos in dieser Kategorie.",
    "tile.open": (t) => `„${t}“ öffnen`,
    "about.title": "Über mich",
    "about.default": "Jedes Bild auf dieser Seite ist ein Moment, den ich festhalten und teilen wollte: ein Licht, ein Ort, eine Stimmung. Danke, dass Sie sich Zeit nehmen, sie anzuschauen. Viel Freude beim Entdecken!",
    "contact.title": "Kontakt",
    "contact.lead": "Eine Frage, ein Projekt, Lust auf einen Abzug oder einfach nur Hallo sagen? Schreiben Sie mir, ich antworte gerne.",
    "foot.privacy": "Datenschutz und Impressum", "foot.top": "Nach oben",
    "copy": (name) => `© ${new Date().getFullYear()} ${name} · Alle Rechte vorbehalten`,
    "lb.aria": "Foto im Vollbild", "lb.download": "Foto herunterladen", "lb.download.short": "Herunterladen",
    "lb.close": "Schliessen", "lb.prev": "Vorheriges Foto", "lb.next": "Nächstes Foto",
    "nav.work": "Galerie", "nav.services": "Shootings",
    "menu.open": "Menü", "menu.close": "Menü schliessen",
    "hero.sub": (v) => `Fotograf${v ? " in " + v : ""}. Familie, Schwangerschaft, Anlässe und Architektur.`,
    "btn.work": "Fotos ansehen", "btn.book": "Shooting anfragen",
    "hero.pause": "Diashow anhalten", "hero.play": "Diashow fortsetzen",
    "services.title": "Shootings und Abzüge",
    "services.lead": "Jedes Projekt ist anders, vom kleinen Porträt bis zum grossen Fest. Erzählen Sie mir Ihre Idee: Ich schlage Ihnen einen Preis vor, der zum Umfang des Projekts passt.",
    "steps.title": "So läuft es ab",
    "steps.1.t": "Sie schreiben mir", "steps.1.p": "Erzählen Sie mir Ihre Idee, mit einem Datum, falls Sie schon eines haben.",
    "steps.2.t": "Ich mache ein Angebot", "steps.2.p": "Der Preis hängt vom Umfang des Projekts ab. Sie kennen ihn, bevor Sie sich entscheiden.",
    "steps.3.t": "Wir planen das Shooting", "steps.3.p": "Ort, Zeitpunkt und Anzahl der Fotos legen wir gemeinsam fest.",
    "steps.4.t": "Sie erhalten Ihre Fotos", "steps.4.p": "Ich wähle sie aus, bearbeite sie und sende sie Ihnen in der vereinbarten Zeit.",
    "price.ask": "Preis auf Anfrage", "service.ask": "Anfragen",
    "about.where": "Wohnort", "about.what": "Ich fotografiere", "about.subjects": "Familie, Schwangerschaft, Anlässe und Architektur",
    "about.find": "Anderswo",
    "contact.write": "Schreiben Sie mir",
    "f.name": "Ihr Name", "f.email": "Ihre E-Mail", "f.subject": "Thema", "f.date": "Gewünschtes Datum", "f.optional": "freiwillig",
    "f.msg": "Ihre Nachricht", "f.other": "Etwas anderes", "f.send": "Anfrage senden",
    "f.note": "Ihre Anfrage erreicht mich per E-Mail, über den Dienst Web3Forms.", "f.privacy": "Datenschutz",
    "f.err.name": "Geben Sie Ihren Namen ein.", "f.err.email": "Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.ch.", "f.err.msg": "Schreiben Sie ein paar Worte zu Ihrer Anfrage.",
    "f.sending": "Wird gesendet…", "f.ok": "Vielen Dank! Ihre Anfrage wurde gesendet. Ich antworte so bald wie möglich.",
    "f.fail": "Das Senden hat nicht geklappt. Ihre Nachricht ist noch da: Versuchen Sie es erneut oder schreiben Sie mir an",
    "f.copy": "Adresse kopieren", "f.copied": "Adresse kopiert",
    "mail.subject": (s) => `Anfrage über ShotbyS: ${s}`, "mail.from": "Name", "mail.reply": "Antwort an",
    "nf.title": "Diese Seite gibt es nicht", "nf.text": "Der Link ist vielleicht alt oder falsch abgeschrieben. Die Fotos sind aber noch da.", "nf.back": "Zurück zu den Fotos",
    "theme.light": "Zum hellen Modus wechseln", "theme.dark": "Zum dunklen Modus wechseln",
    "meta.title": "Fotograf bei Lausanne (Waadt) · Spasko Spasov",
    "meta.desc": "Fotograf in Froideville bei Lausanne: Porträts, Familien, Schwangerschaft, Neugeborene, Anlässe und Geburtstage. Portfolio von Spasko Spasov.",
    "legal.title": "Datenschutz und Impressum",
    "legal.back": "Zurück zur Website", "legal.home.aria": "ShotbyS, Startseite",
    "legal.notice": "Diese Übersetzung dient nur der Information. Im Zweifelsfall gilt die französische Fassung.",
    "legal.intro": "Kurz gesagt: Diese Website setzt <strong>keine Cookies</strong>, verwendet <strong>keine Reichweitenmessung</strong> und keine Werbung, und lädt beim Besuch <strong>keine externen Dienste</strong>. Nur wenn Sie das Kontaktformular absenden, läuft Ihre Anfrage über den Dienst <strong>Web3Forms</strong>, der sie mir per E-Mail weiterleitet. Die Schrift liegt auf der Website selbst.",
    "legal.updated": "Letzte Aktualisierung: 23. Dezember 2026",
    "toc.aria": "Inhalt",
    "toc.editeur": "Herausgeber", "toc.donnees": "Bearbeitete Daten", "toc.droits": "Ihre Rechte", "toc.photos": "Fotos und Urheberrecht", "toc.securite": "Sicherheit",
    "legal.editeur.h2": "Herausgeber und Verantwortlicher",
    "legal.dt.resp": "Verantwortlich", "legal.dt.addr": "Adresse", "legal.dt.contact": "Kontakt",
    "legal.host": `<h3>Hosting und Domainname</h3>
    <p>Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (Genf), Schweiz. Die Website und ihre Daten werden in der Schweiz gehostet.</p>`,
    "legal.donnees": `<h2>Bearbeitete Daten</h2>
    <p>Diese Erklärung gilt nach dem schweizerischen Datenschutzgesetz (DSG) und, für Besucherinnen und Besucher in der Europäischen Union, nach der Datenschutz-Grundverordnung (DSGVO).</p>
    <h3>Technische Protokolle des Hosters</h3>
    <p>Bei jedem Besuch speichert der Server des Hosters Infomaniak automatisch technische Daten in Protokollen: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und den Browsertyp. Diese Protokolle dienen ausschliesslich der Sicherheit und dem Betrieb der Website, werden nur begrenzt aufbewahrt und bleiben in der Schweiz. Ich nutze sie nicht, um Besucher zu verfolgen oder zu identifizieren. Mehr dazu in der Datenschutzerklärung von Infomaniak auf <a href="https://www.infomaniak.com/de" rel="noopener noreferrer" target="_blank">infomaniak.com</a>.</p>
    <p>Rechtsgrundlage (DSGVO): berechtigtes Interesse an einer sicheren und verfügbaren Website (Art. 6 Abs. 1 lit. f).</p>
    <h3>Wenn Sie mich kontaktieren</h3>
    <p>Wenn Sie das Kontaktformular absenden, werden Ihr Name, Ihre E-Mail-Adresse, das Thema, das gewünschte Datum und Ihre Nachricht verschlüsselt an den Dienst <a href="https://web3forms.com/" rel="noopener noreferrer" target="_blank">Web3Forms</a> übermittelt, der sie an mein Postfach weiterleitet. Dieser Anbieter erhält auch technische Daten wie Ihre IP-Adresse, kann Anfragen für begrenzte Zeit aufbewahren und sie ausserhalb der Schweiz und der Europäischen Union bearbeiten. Wenn Sie möchten, schreiben Sie mir direkt per E-Mail: Das Formular ist freiwillig.</p>
    <p>Ob per Formular, E-Mail oder Nachricht: Ich verwende Ihren Namen, Ihre Adresse und den Inhalt Ihrer Nachricht nur, um Ihnen zu antworten und gegebenenfalls eine Leistung vorzubereiten. Diese Daten werden weder verkauft noch an andere Dritte weitergegeben. Ich lösche sie, sobald sie nicht mehr benötigt werden, vorbehaltlich gesetzlicher Aufbewahrungspflichten (zum Beispiel in der Buchhaltung).</p>
    <p>Rechtsgrundlage (DSGVO): vorvertragliche Massnahmen oder Vertragserfüllung (Art. 6 Abs. 1 lit. b), sonst berechtigtes Interesse an der Beantwortung Ihrer Anfrage (lit. f).</p>
    <h3>Links zu anderen Websites</h3>
    <p>Der Link zu Instagram führt Sie von dieser Website weg. Dann gilt die Datenschutzerklärung von Meta. Es werden keine Daten an Instagram gesendet, solange Sie diesen Link nicht anklicken.</p>
    <h3>Cookies und Speicher im Browser</h3>
    <p>Es werden keine Cookies verwendet. Ihre Wahl der Sprache und des hellen oder dunklen Modus wird im lokalen Speicher Ihres Browsers gemerkt, damit die Website beim nächsten Mal gleich öffnet; sie wird nirgendwohin gesendet. Das Bearbeitungswerkzeug, das nur dem Inhaber der Website dient, speichert seine Änderungen im lokalen Speicher von dessen Browser.</p>`,
    "legal.droits": `<h2>Ihre Rechte</h2>
    <p>Sie können jederzeit Auskunft über Ihre Daten, deren Berichtigung oder Löschung verlangen. Sie können auch die Einschränkung der Bearbeitung verlangen, ihr widersprechen oder Ihre Daten in einem gängigen Format erhalten (Datenübertragbarkeit). Schreiben Sie mir an die oben angegebene Adresse. Ich antworte innerhalb von 30 Tagen.</p>
    <p>Sie können sich auch an den <a href="https://www.edoeb.admin.ch/de" rel="noopener noreferrer" target="_blank">Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)</a> in der Schweiz oder an die Datenschutzbehörde Ihres Wohnsitzlandes in der Europäischen Union wenden.</p>`,
    "legal.photos": `<h2>Fotos und Urheberrecht</h2>
    <p>Alle Fotografien auf dieser Website sind Originalwerke, geschützt durch das schweizerische Urheberrechtsgesetz (URG) und internationale Abkommen. <strong>Jede Vervielfältigung, Verbreitung, Bearbeitung oder kommerzielle Nutzung ohne vorherige schriftliche Erlaubnis ist untersagt</strong>, auch in sozialen Netzwerken und zum Training von Systemen künstlicher Intelligenz. Das Herunterladen eines Fotos zur privaten Betrachtung ist erlaubt. Für eine Lizenz oder einen Abzug kontaktieren Sie mich.</p>
    <h3>Recht am eigenen Bild</h3>
    <p>Erkennbare Personen auf den Fotos haben der Veröffentlichung zugestimmt. Wenn Sie sich auf einem Bild erkennen und dessen Entfernung wünschen, schreiben Sie mir: Das Foto wird umgehend entfernt.</p>`,
    "legal.securite": `<h2>Sicherheit</h2>
    <p>Die Website wird ausschliesslich über HTTPS (verschlüsselte Verbindung) ausgeliefert, mit strengen Sicherheits-Headern. Eine Content Security Policy verhindert das Laden von Skripten, Schriften oder Ressourcen anderer Websites, und die Website kann nicht im Rahmen einer anderen Website angezeigt werden. Die Website erhebt weder Passwörter noch Zahlungen.</p>`,
    "legal.modifs": `<h2>Änderungen</h2>
    <p>Diese Erklärung kann aktualisiert werden. Das Datum der letzten Aktualisierung steht oben auf der Seite.</p>`,
  },

  it: {
    "nav.aria": "Navigazione principale",
    "nav.gallery": "Galleria", "nav.about": "Chi sono", "nav.contact": "Contatti",
    "mark.aria": "ShotbyS, torna su",
    "lang.aria": "Lingua",
    "hello.day": "Buongiorno e benvenuti", "hello.night": "Buonasera e benvenuti",
    "sig.default": "Fotografie",
    "welcome.default": "Grazie di essere passati di qui. Tutte le foto di questo portfolio sono state scattate da me: prendetevi il vostro tempo, aprite quelle che vi parlano e non esitate a scrivermi.",
    "count": (n, c) => `${n} ${n > 1 ? "fotografie" : "fotografia"} · ${c} ${c > 1 ? "serie" : "serie"}`,
    "btn.discover": "Scopri la galleria", "btn.contact": "Contattami",
    "feature.aria": "Apri la foto in evidenza",
    "gallery.title": "Galleria", "filters.aria": "Filtra per categoria",
    "cat.all": "Tutte", "cat.Portraits & familles": "Ritratti & famiglie", "cat.Séries & projets perso": "Serie & progetti personali", "cat.Événements & anniversaires": "Eventi & compleanni",
    "kw.Portraits & familles": "bambini · coppie · maternità · neonati", "kw.Événements & anniversaires": "feste · pranzi · incontri", "kw.Séries & projets perso": "luoghi · architettura · viaggi · creatività",
    "cat.Paysage": "Paesaggio", "cat.Mer": "Mare", "cat.Ville": "Città", "cat.Nature": "Natura", "cat.Extérieur": "All'aperto", "cat.Street": "Street",
    "grid.empty": "Nessuna foto in questa categoria.",
    "tile.open": (t) => `Apri «${t}»`,
    "about.title": "Chi sono",
    "about.default": "Ogni immagine di questo sito è un momento che ho voluto conservare e condividere: una luce, un luogo, un'atmosfera. Grazie per il tempo dedicato a guardarle. Buona visita!",
    "contact.title": "Contatti",
    "contact.lead": "Una domanda, un progetto, il desiderio di una stampa o semplicemente voglia di salutare? Scrivetemi, vi risponderò con piacere.",
    "foot.privacy": "Privacy e note legali", "foot.top": "Torna su",
    "copy": (name) => `© ${new Date().getFullYear()} ${name} · Tutti i diritti riservati`,
    "lb.aria": "Foto a schermo intero", "lb.download": "Scarica la foto", "lb.download.short": "Scarica",
    "lb.close": "Chiudi", "lb.prev": "Foto precedente", "lb.next": "Foto successiva",
    "nav.work": "Galleria", "nav.services": "Servizi",
    "menu.open": "Menu", "menu.close": "Chiudi il menu",
    "hero.sub": (v) => `Fotografo${v ? " a " + v : ""}. Famiglia, maternità, eventi e architettura.`,
    "btn.work": "Guarda le foto", "btn.book": "Prenota un servizio",
    "hero.pause": "Metti in pausa la presentazione", "hero.play": "Riprendi la presentazione",
    "services.title": "Servizi e stampe",
    "services.lead": "Ogni progetto è diverso, dal piccolo ritratto alla grande festa. Raccontatemi la vostra idea: vi propongo un prezzo adatto alle dimensioni del progetto.",
    "steps.title": "Come funziona",
    "steps.1.t": "Mi scrivete", "steps.1.p": "Raccontatemi la vostra idea, con una data se ne avete già una.",
    "steps.2.t": "Vi faccio un'offerta", "steps.2.p": "Il prezzo dipende dalle dimensioni del progetto. Lo conoscete prima di decidere.",
    "steps.3.t": "Prepariamo il servizio", "steps.3.p": "Luogo, momento e numero di foto si decidono insieme.",
    "steps.4.t": "Ricevete le vostre foto", "steps.4.p": "Le seleziono, le ritocco e ve le invio nei tempi concordati.",
    "price.ask": "Prezzo su richiesta", "service.ask": "Chiedi",
    "about.where": "Dove", "about.what": "Fotografo", "about.subjects": "Famiglia, maternità, eventi e architettura",
    "about.find": "Altrove",
    "contact.write": "Scrivetemi",
    "f.name": "Il vostro nome", "f.email": "La vostra e-mail", "f.subject": "Argomento", "f.date": "Data desiderata", "f.optional": "facoltativo",
    "f.msg": "Il vostro messaggio", "f.other": "Altro", "f.send": "Invia la mia richiesta",
    "f.note": "La vostra richiesta mi arriva per e-mail, tramite il servizio Web3Forms.", "f.privacy": "Privacy",
    "f.err.name": "Indicate il vostro nome.", "f.err.email": "Indicate un indirizzo e-mail valido, per esempio nome@esempio.ch.", "f.err.msg": "Scrivete qualche parola sulla vostra richiesta.",
    "f.sending": "Invio in corso…", "f.ok": "Grazie! La vostra richiesta è stata inviata. Vi risponderò appena possibile.",
    "f.fail": "L'invio non è riuscito. Il vostro messaggio è ancora qui: riprovate, oppure scrivetemi a",
    "f.copy": "Copia l'indirizzo", "f.copied": "Indirizzo copiato",
    "mail.subject": (s) => `Richiesta tramite ShotbyS: ${s}`, "mail.from": "Nome", "mail.reply": "Rispondere a",
    "nf.title": "Questa pagina non esiste", "nf.text": "Il link forse è vecchio o copiato male. Le foto invece sono ancora qui.", "nf.back": "Torna alle foto",
    "theme.light": "Passa alla modalità chiara", "theme.dark": "Passa alla modalità scura",
    "meta.title": "Fotografo vicino a Losanna (Vaud) · Spasko Spasov",
    "meta.desc": "Fotografo a Froideville vicino a Losanna: ritratti, famiglie, maternità, neonati, eventi e compleanni. Portfolio di Spasko Spasov.",
    "legal.title": "Privacy e note legali",
    "legal.back": "Torna al sito", "legal.home.aria": "ShotbyS, home",
    "legal.notice": "Questa traduzione è fornita a titolo informativo. In caso di dubbio fa fede la versione francese.",
    "legal.intro": "In breve: questo sito <strong>non usa cookie</strong>, <strong>nessuno strumento di statistica</strong> né pubblicità, e durante la visita non carica <strong>nessun servizio esterno</strong>. Solo se inviate il modulo di contatto, la richiesta passa dal servizio <strong>Web3Forms</strong>, che me la inoltra per e-mail. Il carattere è ospitato sul sito stesso.",
    "legal.updated": "Ultimo aggiornamento: 23 dicembre 2026",
    "toc.aria": "Indice",
    "toc.editeur": "Editore", "toc.donnees": "Dati trattati", "toc.droits": "I vostri diritti", "toc.photos": "Foto e diritto d'autore", "toc.securite": "Sicurezza",
    "legal.editeur.h2": "Editore e titolare del trattamento",
    "legal.dt.resp": "Titolare", "legal.dt.addr": "Indirizzo", "legal.dt.contact": "Contatto",
    "legal.host": `<h3>Hosting e nome di dominio</h3>
    <p>Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias (Ginevra), Svizzera. Il sito e i suoi dati sono ospitati in Svizzera.</p>`,
    "legal.donnees": `<h2>Dati trattati</h2>
    <p>La presente informativa si applica secondo la legge federale svizzera sulla protezione dei dati (LPD) e, per i visitatori che si trovano nell'Unione europea, secondo il Regolamento generale sulla protezione dei dati (RGPD).</p>
    <h3>Registri tecnici dell'hosting</h3>
    <p>A ogni visita, il server dell'hosting Infomaniak registra automaticamente dati tecnici nei registri: il vostro indirizzo IP, la data e l'ora, la pagina richiesta e il tipo di browser. Questi registri servono unicamente alla sicurezza e al buon funzionamento del sito, sono conservati per un periodo limitato e restano in Svizzera. Non li utilizzo per seguire o identificare i visitatori. Per saperne di più, consultate l'informativa sulla privacy di Infomaniak su <a href="https://www.infomaniak.com/it" rel="noopener noreferrer" target="_blank">infomaniak.com</a>.</p>
    <p>Base giuridica (RGPD): interesse legittimo a offrire un sito sicuro e disponibile (art. 6 par. 1 lett. f).</p>
    <h3>Quando mi contattate</h3>
    <p>Quando inviate il modulo di contatto, il vostro nome, l'indirizzo e-mail, l'argomento, la data desiderata e il messaggio vengono trasmessi con una connessione cifrata al servizio <a href="https://web3forms.com/" rel="noopener noreferrer" target="_blank">Web3Forms</a>, che li inoltra alla mia casella di posta. Questo fornitore riceve anche dati tecnici come il vostro indirizzo IP, può conservare le richieste per un periodo limitato e trattarle fuori dalla Svizzera e dall'Unione europea. Se preferite, scrivetemi direttamente per e-mail: il modulo è facoltativo.</p>
    <p>Che usiate il modulo, l'e-mail o un messaggio, utilizzo il vostro nome, il vostro indirizzo e il contenuto del messaggio unicamente per rispondervi e, se del caso, per preparare una prestazione. Questi dati non vengono venduti né trasmessi ad altri terzi. Li cancello quando non sono più necessari, fatti salvi gli obblighi legali di conservazione (ad esempio contabili).</p>
    <p>Base giuridica (RGPD): misure precontrattuali o esecuzione di un contratto (art. 6 par. 1 lett. b), altrimenti interesse legittimo a rispondere alla vostra richiesta (lett. f).</p>
    <h3>Link ad altri siti</h3>
    <p>Il link a Instagram vi fa lasciare questo sito. Si applica allora l'informativa sulla privacy di Meta. Nessun dato viene inviato a Instagram finché non cliccate su quel link.</p>
    <h3>Cookie e memoria del browser</h3>
    <p>Non viene usato alcun cookie. La lingua e la modalità (chiara o scura) scelte vengono ricordate nella memoria locale del vostro browser, così che il sito si apra allo stesso modo la volta successiva; non vengono inviate da nessuna parte. Lo strumento di modifica, riservato al proprietario del sito, salva le proprie modifiche nella memoria locale del browser del proprietario.</p>`,
    "legal.droits": `<h2>I vostri diritti</h2>
    <p>Potete chiedere in qualsiasi momento l'accesso ai vostri dati, la loro rettifica o cancellazione. Potete anche chiedere la limitazione del trattamento, opporvi o ricevere i vostri dati in un formato comune (portabilità). Scrivetemi all'indirizzo indicato sopra. Rispondo entro 30 giorni.</p>
    <p>Potete anche rivolgervi all'<a href="https://www.edoeb.admin.ch/it" rel="noopener noreferrer" target="_blank">Incaricato federale della protezione dei dati e della trasparenza (IFPDT)</a> in Svizzera, o all'autorità di protezione dei dati del vostro paese di residenza nell'Unione europea.</p>`,
    "legal.photos": `<h2>Foto e diritto d'autore</h2>
    <p>Tutte le fotografie di questo sito sono opere originali protette dalla legge federale sul diritto d'autore (LDA) e dalle convenzioni internazionali. <strong>Qualsiasi riproduzione, diffusione, modifica o utilizzo commerciale senza previa autorizzazione scritta è vietato</strong>, anche sui social network e per l'addestramento di sistemi di intelligenza artificiale. Scaricare una foto per guardarla privatamente è consentito. Per una licenza o una stampa, contattatemi.</p>
    <h3>Diritto all'immagine</h3>
    <p>Le persone riconoscibili nelle foto hanno acconsentito alla loro pubblicazione. Se vi riconoscete in un'immagine e desiderate che venga rimossa, scrivetemi: la foto sarà rimossa rapidamente.</p>`,
    "legal.securite": `<h2>Sicurezza</h2>
    <p>Il sito è servito unicamente in HTTPS (connessione cifrata), con intestazioni di sicurezza rigorose. Una politica di sicurezza dei contenuti impedisce il caricamento di qualsiasi script, carattere o risorsa proveniente da un altro sito, e il sito non può essere visualizzato all'interno di un altro sito. Il sito non raccoglie né password né pagamenti.</p>`,
    "legal.modifs": `<h2>Modifiche</h2>
    <p>La presente informativa può essere aggiornata. La data dell'ultimo aggiornamento figura in cima alla pagina.</p>`,
  },
};

const LANG = (() => {
  const ok = (l) => Object.hasOwn(LANGS, l);
  const q = new URLSearchParams(location.search).get("lang");
  if (ok(q)) { try { localStorage.setItem("shotbys-lang", q); } catch { /* rien */ } return q; }
  try { const s = localStorage.getItem("shotbys-lang"); if (ok(s)) return s; } catch { /* rien */ }
  for (const l of navigator.languages || [navigator.language || ""]) {
    const b = String(l).slice(0, 2).toLowerCase();
    if (ok(b)) return b;
  }
  return "fr";
})();

// t("clé") : le texte dans la langue choisie (sinon en français)
const t = (key, ...args) => {
  const v = I18N[LANG][key] ?? I18N.fr[key];
  return typeof v === "function" ? v(...args) : v;
};
// tr(objet, "champ") : un champ de photos.js dans la langue choisie (titre_en, ville_de…)
const tr = (o, field) => (o && (o[`${field}_${LANG}`] || o[field])) || "";

{
  document.documentElement.lang = LANG;
  const own = (k) => I18N[LANG][k];
  // le français est déjà écrit dans les pages : on ne remplace que s'il existe une traduction
  for (const el of document.querySelectorAll("[data-i18n]")) if (own(el.dataset.i18n)) el.textContent = own(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-html]")) if (own(el.dataset.i18nHtml)) el.innerHTML = own(el.dataset.i18nHtml);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) if (own(el.dataset.i18nAria)) el.setAttribute("aria-label", own(el.dataset.i18nAria));
  for (const el of document.querySelectorAll("[data-i18n-title]")) if (own(el.dataset.i18nTitle)) el.title = own(el.dataset.i18nTitle);
  for (const el of document.querySelectorAll("[data-only-lang]")) el.hidden = el.dataset.onlyLang === "fr" ? LANG !== "fr" : LANG === "fr";

  // menu des langues
  const menu = document.getElementById("lang");
  if (menu) {
    menu.querySelector("summary span").textContent = LANG.toUpperCase();
    for (const a of menu.querySelectorAll("a[hreflang]")) {
      if (a.hreflang === LANG) a.setAttribute("aria-current", "true");
      a.addEventListener("click", () => { try { localStorage.setItem("shotbys-lang", a.hreflang); } catch { /* rien */ } });
    }
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  }

  // adresse canonique de la page dans cette langue
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon && LANG !== "fr") canon.href = canon.href.split("?")[0] + "?lang=" + LANG;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && document.body.dataset.page === "accueil" && own("meta.desc")) desc.content = own("meta.desc");
}
