// ─────────────────────────────────────────────────────────────
//  ShotbyS : vos réglages et la liste de vos photos
//  Modifiez ce fichier pour personnaliser le site.
// ─────────────────────────────────────────────────────────────

// Vos informations. Laissez une valeur vide ("") pour la masquer.
// Traductions : le même champ suivi de _en (anglais), _de (allemand) ou _it (italien).
// Sans traduction, le texte français s'affiche dans toutes les langues.
const SITE = {
  nom: "ShotbyS",
  // Votre nom tel qu'il doit apparaître (ex. "Photographies de Marie Dupont")
  signature: "Photographies de Spasko Spasov",
  signature_en: "Photographs by Spasko Spasov",
  signature_de: "Fotografien von Spasko Spasov",
  signature_it: "Fotografie di Spasko Spasov",
  // Le mot d'accueil sous le titre (laissez vide pour le texte par défaut)
  bienvenue: "",
  // Quelques lignes sur vous : ce que vous photographiez, où, avec quoi.
  apropos: "",
  ville: "Froideville, Suisse",
  ville_en: "Froideville, Switzerland",
  ville_de: "Froideville, Schweiz",
  ville_it: "Froideville, Svizzera",
  email: "spaskospasov94@gmail.com",
  // Clé publique Web3Forms : les demandes du formulaire arrivent à l'adresse liée à cette clé.
  // Vide : le bouton ouvre la messagerie du visiteur.
  formulaire: "e39b1885-2ad5-4845-b423-b0518b9c3690",
  instagram: "shotbys7", // juste le pseudo, sans @ (le lien Instagram s'affiche dès qu'il est rempli)
  // Votre portrait pour « À propos » (ex. "photos/portrait.jpg"). Vide : une de vos photos s'affiche.
  portrait: "photos/portrait-spasko-spasov.jpg",
  // Photo de la galerie affichée dans « À propos » tant que le portrait est vide
  photoApropos: "photos/poneys-enfants.jpg",
  // Ordre des photos dans l'animation d'ouverture (la galerie suit l'ordre de la liste PHOTOS).
  // Une photo absente d'ici reste dans la galerie sans passer dans l'animation. Liste vide : toutes défilent.
  animation: [
    // Portraits & familles
    "photos/bebe-sourire.jpg",
    "photos/fillette-panda.jpg",
    "photos/bebe-eclat-de-rire.jpg",
    "photos/nouveau-ne-premiers-jours.jpg",
    "photos/fillette-vespa.jpg",
    "photos/portrait-petite-fille.jpg",
    "photos/portrait-bebe-bord-eau.jpg",
    "photos/enfants-complices.jpg",
    "photos/poneys-enfants.jpg",
    "photos/portrait-enfant-ete.jpg",
    "photos/maternite-robe-rouge.jpg",
    // Événements & anniversaires
    "photos/evenement-jour-de-fete.jpg",
    "photos/evenement-salle-bleue.jpg",
    // Séries & projets perso
    "photos/village-cotier.jpg",
    "photos/domaine-pierre.jpg",
    "photos/hotel-chateau.jpg",
    "photos/bebe-quatre-mois.jpg",
    "photos/cave-arcades.jpg",
  ],
  // Pour la page « Confidentialité et mentions légales » (obligatoire en Suisse et dans l'UE)
  responsable: "Spasko Spasov", // votre nom complet
  adresse: "Ch. du Closel 2c, 1055 Froideville, Suisse",     // adresse postale (rue, NPA, ville, pays)
  adresse_en: "Ch. du Closel 2c, 1055 Froideville, Switzerland",
  adresse_de: "Ch. du Closel 2c, 1055 Froideville, Schweiz",
  adresse_it: "Ch. du Closel 2c, 1055 Froideville, Svizzera",
  // Bouton « Modifier le site » en bas de page. Laissez false sur le site public :
  // vous pouvez toujours ouvrir l'éditeur en ajoutant #edition à la fin de l'adresse.
  modifier: false,
};

// Vos photos.
// 1. Copiez vos fichiers .jpg ou .webp dans le dossier « photos/ ».
// 2. Ajoutez une ligne par photo ci-dessous.
//    src      : chemin du fichier (ex. "photos/montagne.jpg")
//    titre    : le nom de la photo
//    categorie: Portraits & familles, Événements & anniversaires, Séries & projets perso (crée les filtres automatiquement)
//    lieu, annee : facultatifs
//    cadre : facultatif, partie à garder visible en ouverture ("horizontal% vertical%", ex. "50% 30%" = vers le haut)
//    sujet : facultatif, zone à ne jamais recouvrir dans la galerie superposée : "gauche haut droite bas" en %,
//            ex. "20 5 52 60" pour un visage en haut à gauche. Sans sujet : le centre de la photo est protégé.
//    desc  : facultatif, ce qu'on voit sur la photo (lu par Google et les lecteurs d'écran), avec desc_en, desc_de, desc_it
//    leger : true si les versions légères existent dans « vignettes/ » (nom-500.webp, nom-800.webp, nom-1200.webp)
//    titre_en, titre_de, titre_it : le titre en anglais, allemand, italien (facultatifs)
// La galerie suit l'ordre de cette liste ; l'animation d'ouverture suit « animation » ci-dessus.
//
// Tant que « src » est vide, le site affiche une image d'exemple dessinée.
const PHOTOS = [
  { src: "photos/noel-frere-soeur.jpg", titre: "Frère et sœur", titre_en: "Brother and Sister", titre_de: "Bruder und Schwester", titre_it: "Fratello e sorella", categorie: 'Portraits & familles', w: 1440, h: 1800, lieu: "", annee: "", cadre: "50% 18%", sujet: "17 2 78 70", leger: true,
    desc: "Petit garçon souriant et petite fille en robe bordeaux, enlacés devant un fond rose avec des décorations de Noël", desc_en: "Smiling little boy and girl in a burgundy dress, arm in arm in front of a pink backdrop with Christmas decorations", desc_de: "Lachender kleiner Junge und Mädchen in bordeauxrotem Kleid, Arm in Arm vor rosa Hintergrund mit Weihnachtsdekoration", desc_it: "Bambino sorridente e bambina in abito bordeaux, abbracciati davanti a uno sfondo rosa con decorazioni natalizie" },
  { src: "photos/noel-famille.jpg", titre: "En famille", titre_en: "Family Portrait", titre_de: "Familienporträt", titre_it: "In famiglia", categorie: 'Portraits & familles', w: 1440, h: 1800, lieu: "", annee: "", cadre: "50% 12%", sujet: "18 3 80 88", leger: true,
    desc: "Portrait de famille en noir et blanc : un couple et ses deux enfants", desc_en: "Black and white family portrait: a couple with their two children", desc_de: "Familienporträt in Schwarz-Weiss: ein Paar mit seinen zwei Kindern", desc_it: "Ritratto di famiglia in bianco e nero: una coppia con i due figli" },
  { src: "photos/noel-jouets.jpg", titre: "L'atelier de Noël", titre_en: "Christmas Playtime", titre_de: "Weihnachtszauber", titre_it: "Giochi di Natale", categorie: 'Portraits & familles', w: 1440, h: 1800, lieu: "", annee: "", cadre: "50% 35%", sujet: "5 15 88 72", leger: true,
    desc: "Deux enfants assis sur un fond rose, entourés de petits sapins argentés et de peluches", desc_en: "Two children sitting on a pink backdrop with small silver Christmas trees and soft toys", desc_de: "Zwei Kinder vor rosa Hintergrund mit kleinen silbernen Tannenbäumen und Plüschtieren", desc_it: "Due bambini seduti su uno sfondo rosa tra piccoli alberi argentati e peluche" },
  { src: "photos/portrait-bebe-bord-eau.jpg", titre: "Au bord de l'eau", titre_en: 'By the Water', titre_de: 'Am Wasser', titre_it: "In riva all'acqua", categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "65% 52%", sujet: "35 24 82 62", leger: true,
    desc: "Bébé souriant en salopette claire, assis au bord d'une piscine", desc_en: "Smiling baby in light dungarees sitting by a pool", desc_de: "Lachendes Baby in heller Latzhose am Rand eines Pools", desc_it: "Bebè sorridente in salopette chiara seduto a bordo piscina" },
  { src: "photos/cave-arcades.jpg", titre: 'Sous les arcades', titre_en: 'Under the Arches', titre_de: 'Unter den Arkaden', titre_it: 'Sotto le arcate', categorie: 'Séries & projets perso', w: 1350, h: 1800, lieu: "", annee: "", cadre: "50% 50%", sujet: "30 25 75 70", leger: true,
    desc: "Allée voûtée en pierre avec des bancs en bois et des tonneaux", desc_en: "Vaulted stone walkway with wooden benches and barrels", desc_de: "Gewölbter Steingang mit Holzbänken und Fässern", desc_it: "Passaggio a volta in pietra con panche di legno e botti" },
  { src: "photos/portrait-petite-fille.jpg", titre: 'Douceur du matin', titre_en: 'Morning Light', titre_de: 'Morgenlicht', titre_it: 'Luce del mattino', categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "25% 12%", sujet: "20 5 52 60", leger: true,
    desc: "Portrait d'une petite fille en chemise rose près d'une fenêtre", desc_en: "Portrait of a little girl in a pink shirt near a window", desc_de: "Porträt eines kleinen Mädchens in rosa Hemd am Fenster", desc_it: "Ritratto di una bambina in camicia rosa vicino a una finestra" },
  { src: "photos/bebe-quatre-mois.jpg", titre: "Quatre mois", titre_en: "Four Months", titre_de: "Vier Monate", titre_it: "Quattro mesi", categorie: 'Séries & projets perso', w: 1200, h: 1800, lieu: "", annee: "", cadre: "60% 45%", sujet: "5 10 92 65", leger: true,
    desc: "Double exposition d'un bébé avec une carte « 4 mois »", desc_en: "Double exposure of a baby with a “4 months” card", desc_de: "Doppelbelichtung eines Babys mit einer Karte «4 Monate»", desc_it: "Doppia esposizione di un bebè con un cartoncino «4 mesi»" },
  { src: "photos/maternite-robe-rouge.jpg", titre: 'Robe rouge', titre_en: 'Red Dress', titre_de: 'Rotes Kleid', titre_it: 'Vestito rosso', categorie: 'Portraits & familles', w: 1355, h: 1800, lieu: "", annee: "", cadre: "65% 38%", sujet: "50 28 90 85", leger: true,
    desc: "Photo de maternité : femme enceinte en robe rouge dans une ruelle en pierre", desc_en: "Maternity photo: pregnant woman in a red dress in a stone alley", desc_de: "Schwangerschaftsfoto: Frau in rotem Kleid in einer steinernen Gasse", desc_it: "Foto di maternità: donna incinta in abito rosso in un vicolo di pietra" },
  { src: "photos/portrait-enfant-ete.jpg", titre: "Éclat d'été", titre_en: 'Summer Light', titre_de: 'Sommerlicht', titre_it: "Luce d'estate", categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "35% 86%", sujet: "22 46 60 82", leger: true,
    desc: "Enfant souriant sur une bouée rose, devant des palmiers", desc_en: "Smiling child on a pink pool float in front of palm trees", desc_de: "Lachendes Kind auf einem rosa Schwimmring vor Palmen", desc_it: "Bambina sorridente su un salvagente rosa davanti alle palme" },
  { src: "photos/evenement-jour-de-fete.jpg", titre: 'Jour de fête', titre_en: 'A Day to Celebrate', titre_de: 'Festtag', titre_it: 'Giorno di festa', categorie: 'Événements & anniversaires', w: 1200, h: 1800, lieu: "", annee: "", cadre: "62% 18%", sujet: "20 10 75 74", leger: true,
    desc: "Famille en tenue de fête devant une arche de ballons bleus", desc_en: "Family dressed up for a party in front of a blue balloon arch", desc_de: "Festlich gekleidete Familie vor einem Bogen aus blauen Ballons", desc_it: "Famiglia vestita a festa davanti a un arco di palloncini blu" },
  { src: "photos/bebe-sourire.jpg", titre: "Grand sourire", titre_en: "Big Smile", titre_de: "Strahlendes Lächeln", titre_it: "Gran sorriso", categorie: 'Portraits & familles', w: 1800, h: 1196, lieu: "", annee: "", cadre: "66% 25%", sujet: "40 8 88 55", leger: true,
    desc: "Portrait en noir et blanc d'un bébé souriant, allongé près d'une peluche panda", desc_en: "Black and white portrait of a smiling baby lying next to a panda plush", desc_de: "Schwarz-Weiss-Porträt eines lachenden Babys neben einem Plüschpanda", desc_it: "Ritratto in bianco e nero di un bebè sorridente accanto a un panda di peluche" },
  { src: "photos/village-cotier.jpg", titre: 'Village côtier', titre_en: 'Coastal Village', titre_de: 'Küstendorf', titre_it: 'Villaggio sulla costa', categorie: 'Séries & projets perso', w: 1355, h: 1800, lieu: "", annee: "", cadre: "90% 90%", sujet: "28 55 100 92", leger: true,
    desc: "Village de maisons en bois au pied d'une falaise, au bord de la mer", desc_en: "Village of wooden houses below a cliff by the sea", desc_de: "Dorf mit Holzhäusern unter einer Klippe am Meer", desc_it: "Villaggio di case in legno sotto una scogliera in riva al mare" },
  { src: "photos/bebe-eclat-de-rire.jpg", titre: 'Éclat de rire', titre_en: 'Burst of Joy', titre_de: 'Freudenlachen', titre_it: 'Scoppio di gioia', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "35% 60%", sujet: "18 40 60 75", leger: true,
    desc: "Bébé qui rit, assis dans un champ devant une botte de paille", desc_en: "Laughing baby sitting in a field in front of a straw bale", desc_de: "Lachendes Baby auf einem Feld vor einem Strohballen", desc_it: "Bebè che ride seduto in un campo davanti a una balla di paglia" },
  { src: "photos/hotel-chateau.jpg", titre: "L'hôtel aux tourelles", titre_en: "The Turreted Hotel", titre_de: "Das Hotel mit den Türmchen", titre_it: "L'hotel delle torrette", categorie: 'Séries & projets perso', w: 1440, h: 1800, lieu: "", annee: "", cadre: "50% 56%", sujet: "15 5 82 75", leger: true,
    desc: "Hôtel ancien à tourelles, photographié en noir et blanc", desc_en: "Old turreted hotel photographed in black and white", desc_de: "Altes Hotel mit Türmchen, in Schwarz-Weiss fotografiert", desc_it: "Antico hotel con torrette fotografato in bianco e nero" },
  { src: "photos/nouveau-ne-premiers-jours.jpg", titre: 'Premiers jours', titre_en: 'First Days', titre_de: 'Erste Tage', titre_it: 'Primi giorni', categorie: 'Portraits & familles', w: 1800, h: 1200, lieu: "", annee: "", cadre: "88% 50%", sujet: "40 30 96 74", leger: true,
    desc: "Nouveau-né endormi avec un bonnet blanc", desc_en: "Sleeping newborn wearing a white hat", desc_de: "Schlafendes Neugeborenes mit weisser Mütze", desc_it: "Neonato addormentato con un cappellino bianco" },
  { src: "photos/domaine-pierre.jpg", titre: 'Le domaine', titre_en: 'The Estate', titre_de: 'Das Weingut', titre_it: 'La tenuta', categorie: 'Séries & projets perso', w: 1800, h: 1294, lieu: "", annee: "", cadre: "90% 40%", sujet: "55 28 100 92", leger: true,
    desc: "Domaine en pierre avec une tour, sous un ciel du soir", desc_en: "Stone estate with a tower under an evening sky", desc_de: "Steinernes Anwesen mit Turm unter dem Abendhimmel", desc_it: "Tenuta in pietra con una torre sotto un cielo serale" },
  { src: "photos/enfants-complices.jpg", titre: 'Complices', titre_en: 'Partners in Play', titre_de: 'Verbündete', titre_it: 'Complici', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "40% 55%", sujet: "4 34 74 76", leger: true,
    desc: "Deux enfants assis dans un champ de paille", desc_en: "Two children sitting in a straw field", desc_de: "Zwei Kinder auf einem Strohfeld", desc_it: "Due bambini seduti in un campo di paglia" },
  { src: "photos/poneys-enfants.jpg", titre: 'La balade', titre_en: 'The Pony Ride', titre_de: 'Der Ausritt', titre_it: 'La passeggiata', categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "50% 36%", sujet: "22 18 75 82", leger: true,
    desc: "Petite fille sur un poney, une femme en robe rouge à ses côtés", desc_en: "Little girl on a pony with a woman in a red dress beside her", desc_de: "Kleines Mädchen auf einem Pony, neben ihr eine Frau in rotem Kleid", desc_it: "Bambina su un pony con accanto una donna in abito rosso" },
  { src: "photos/evenement-salle-bleue.jpg", titre: 'La salle en bleu', titre_en: 'The Blue Room', titre_de: 'Der blaue Saal', titre_it: 'La sala in blu', categorie: 'Événements & anniversaires', w: 1800, h: 1200, lieu: "", annee: "", cadre: "60% 50%", sujet: "30 12 85 85", leger: true,
    desc: "Salle de fête décorée en bleu, tables dressées et arche de ballons", desc_en: "Party room decorated in blue, with set tables and a balloon arch", desc_de: "Blau dekorierter Festsaal mit gedeckten Tischen und Ballonbogen", desc_it: "Sala da festa decorata in blu, con tavole apparecchiate e arco di palloncini" },
  { src: "photos/fillette-panda.jpg", titre: "Le grand panda", titre_en: "The Big Panda", titre_de: "Der grosse Panda", titre_it: "Il grande panda", categorie: 'Portraits & familles', w: 1800, h: 1200, lieu: "", annee: "", cadre: "8% 25%", sujet: "8 5 92 82", leger: true,
    desc: "Petite fille de profil à côté d'un grand panda en peluche", desc_en: "Little girl in profile next to a big panda plush", desc_de: "Kleines Mädchen im Profil neben einem grossen Plüschpanda", desc_it: "Bambina di profilo accanto a un grande panda di peluche" },
  { src: "photos/fillette-vespa.jpg", titre: 'En Vespa', titre_en: 'On the Vespa', titre_de: 'Auf der Vespa', titre_it: 'In Vespa', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "30% 52%", sujet: "14 34 56 95", leger: true,
    desc: "Petite fille souriante sur une mini Vespa dans un champ de paille", desc_en: "Smiling little girl on a mini Vespa in a straw field", desc_de: "Lachendes Mädchen auf einer Mini-Vespa in einem Strohfeld", desc_it: "Bambina sorridente su una mini Vespa in un campo di paglia" },
];

// Vos séances et tirages (section « Séances »).
// prix : laissez "" pour afficher « Prix sur demande », ou écrivez-le (ex. "dès CHF 250").
// Traductions : nom_en, texte_de, prix_it… comme pour les photos.
// photo : facultatif, la photo montrée à côté (sinon la première de la catégorie). cadre : partie à garder visible.
// tirage : true présente la photo comme un tirage papier, avec une marge blanche.
const SERVICES = [
  { nom: "Portraits & familles", nom_en: "Portraits & families", nom_de: "Porträts & Familien", nom_it: "Ritratti & famiglie",
    texte: "Enfants, familles, maternité et nouveau-nés, en studio ou en extérieur : un shooting en douceur, à la lumière naturelle.",
    texte_en: "Children, families, maternity and newborns, in the studio or outdoors: a relaxed photo shoot in natural light.",
    texte_de: "Kinder, Familien, Schwangerschaft und Neugeborene, im Studio oder draussen: ein entspanntes Shooting bei natürlichem Licht.",
    texte_it: "Bambini, famiglie, maternità e neonati, in studio o all'aperto: uno shooting sereno, con luce naturale.",
    prix: "", photo: "photos/fillette-vespa.jpg", cadre: "50% 48%" },
  { nom: "Événements & anniversaires", nom_en: "Events & birthdays", nom_de: "Anlässe & Geburtstage", nom_it: "Eventi & compleanni",
    texte: "Anniversaires, fêtes, rencontres et petits événements : la journée racontée en images.",
    texte_en: "Birthdays, parties, gatherings and small events: the day told in pictures.",
    texte_de: "Geburtstage, Feste, Treffen und kleine Anlässe: der Tag in Bildern erzählt.",
    texte_it: "Compleanni, feste, incontri e piccoli eventi: la giornata raccontata per immagini.",
    prix: "", photo: "photos/evenement-salle-bleue.jpg" },
  { nom: "Séries & projets perso", nom_en: "Series & personal projects", nom_de: "Serien & eigene Projekte", nom_it: "Serie & progetti personali",
    texte: "Lieux, architecture, voyages, images créatives : ce que je photographie par passion. Une idée à réaliser ensemble ? Parlons-en.",
    texte_en: "Places, architecture, travel, creative images: what I photograph for the love of it. An idea to create together? Let's talk.",
    texte_de: "Orte, Architektur, Reisen, kreative Bilder: was ich aus Leidenschaft fotografiere. Eine gemeinsame Idee? Sprechen wir darüber.",
    texte_it: "Luoghi, architettura, viaggi, immagini creative: ciò che fotografo per passione. Un'idea da realizzare insieme? Parliamone.",
    prix: "", photo: "photos/domaine-pierre.jpg", cadre: "100% 50%" },
  { nom: "Tirages", nom_en: "Prints", nom_de: "Abzüge", nom_it: "Stampe",
    texte: "Une photo de la galerie vous plaît ? Je la fais tirer pour vous, au format de votre choix.",
    texte_en: "Like a photo from the gallery? I'll have it printed for you, in the size you choose.",
    texte_de: "Gefällt Ihnen ein Foto aus der Galerie? Ich lasse es für Sie drucken, im Format Ihrer Wahl.",
    texte_it: "Vi piace una foto della galleria? La faccio stampare per voi, nel formato che preferite.",
    prix: "", photo: "photos/hotel-chateau.jpg", tirage: true },
];
