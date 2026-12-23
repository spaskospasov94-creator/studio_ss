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
  portrait: "",
  // Photo de la galerie affichée dans « À propos » tant que le portrait est vide
  photoApropos: "photos/poneys-enfants.jpg",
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
//    titre_en, titre_de, titre_it : le titre en anglais, allemand, italien (facultatifs)
// Toutes les photos défilent en haut de la page, dans l'ordre de la liste.
//
// Tant que « src » est vide, le site affiche une image d'exemple dessinée.
const PHOTOS = [
  { src: "photos/portrait-bebe-bord-eau.jpg", titre: "Au bord de l'eau", titre_en: 'By the Water', titre_de: 'Am Wasser', titre_it: "In riva all'acqua", categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "65% 52%" },
  { src: "photos/street-ruelle-sud.jpg", titre: 'Ruelle du Sud', titre_en: 'Southern Alley', titre_de: 'Südliche Gasse', titre_it: 'Vicolo del Sud', categorie: 'Séries & projets perso', w: 1417, h: 1800, lieu: "", annee: "", cadre: "45% 48%" },
  { src: "photos/fillette-panda.jpg", titre: "Le grand panda", titre_en: "The Big Panda", titre_de: "Der grosse Panda", titre_it: "Il grande panda", categorie: 'Portraits & familles', w: 1800, h: 1200, lieu: "", annee: "", cadre: "8% 25%" },
  { src: "photos/maternite-robe-rouge.jpg", titre: 'Robe rouge', titre_en: 'Red Dress', titre_de: 'Rotes Kleid', titre_it: 'Vestito rosso', categorie: 'Portraits & familles', w: 1355, h: 1800, lieu: "", annee: "", cadre: "65% 38%" },
  { src: "photos/bebe-eclat-de-rire.jpg", titre: 'Éclat de rire', titre_en: 'Burst of Joy', titre_de: 'Freudenlachen', titre_it: 'Scoppio di gioia', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "35% 60%" },
  { src: "photos/village-cotier.jpg", titre: 'Village côtier', titre_en: 'Coastal Village', titre_de: 'Küstendorf', titre_it: 'Villaggio sulla costa', categorie: 'Séries & projets perso', w: 1355, h: 1800, lieu: "", annee: "", cadre: "90% 90%" },
  { src: "photos/portrait-petite-fille.jpg", titre: 'Douceur du matin', titre_en: 'Morning Light', titre_de: 'Morgenlicht', titre_it: 'Luce del mattino', categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "25% 12%" },
  { src: "photos/poneys-enfants.jpg", titre: 'La balade', titre_en: 'The Pony Ride', titre_de: 'Der Ausritt', titre_it: 'La passeggiata', categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "50% 36%" },
  { src: "photos/hotel-chateau.jpg", titre: "L'hôtel aux tourelles", titre_en: "The Turreted Hotel", titre_de: "Das Hotel mit den Türmchen", titre_it: "L'hotel delle torrette", categorie: 'Séries & projets perso', w: 1440, h: 1800, lieu: "", annee: "", cadre: "50% 56%" },
  { src: "photos/portrait-enfant-ete.jpg", titre: "Éclat d'été", titre_en: 'Summer Light', titre_de: 'Sommerlicht', titre_it: "Luce d'estate", categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "35% 86%" },
  { src: "photos/enfants-complices.jpg", titre: 'Complices', titre_en: 'Partners in Play', titre_de: 'Verbündete', titre_it: 'Complici', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "40% 55%" },
  { src: "photos/nouveau-ne-premiers-jours.jpg", titre: 'Premiers jours', titre_en: 'First Days', titre_de: 'Erste Tage', titre_it: 'Primi giorni', categorie: 'Portraits & familles', w: 1800, h: 1200, lieu: "", annee: "", cadre: "88% 50%" },
  { src: "photos/domaine-pierre.jpg", titre: 'Le domaine', titre_en: 'The Estate', titre_de: 'Das Weingut', titre_it: 'La tenuta', categorie: 'Séries & projets perso', w: 1800, h: 1294, lieu: "", annee: "", cadre: "90% 40%" },
  { src: "photos/bebe-quatre-mois.jpg", titre: "Quatre mois", titre_en: "Four Months", titre_de: "Vier Monate", titre_it: "Quattro mesi", categorie: 'Séries & projets perso', w: 1200, h: 1800, lieu: "", annee: "", cadre: "60% 45%" },
  { src: "photos/cave-arcades.jpg", titre: 'Sous les arcades', titre_en: 'Under the Arches', titre_de: 'Unter den Arkaden', titre_it: 'Sotto le arcate', categorie: 'Séries & projets perso', w: 1350, h: 1800, lieu: "", annee: "", cadre: "50% 50%" },
  { src: "photos/evenement-salle-bleue.jpg", titre: 'La salle en bleu', titre_en: 'The Blue Room', titre_de: 'Der blaue Saal', titre_it: 'La sala in blu', categorie: 'Événements & anniversaires', w: 1800, h: 1200, lieu: "", annee: "", cadre: "60% 50%" },
  { src: "photos/fillette-vespa.jpg", titre: 'En Vespa', titre_en: 'On the Vespa', titre_de: 'Auf der Vespa', titre_it: 'In Vespa', categorie: 'Portraits & familles', w: 1350, h: 1800, lieu: "", annee: "", cadre: "30% 52%" },
  { src: "photos/evenement-jour-de-fete.jpg", titre: 'Jour de fête', titre_en: 'A Day to Celebrate', titre_de: 'Festtag', titre_it: 'Giorno di festa', categorie: 'Événements & anniversaires', w: 1200, h: 1800, lieu: "", annee: "", cadre: "62% 18%" },
  { src: "photos/nouveau-ne-sommeil.jpg", titre: 'Sommeil', titre_en: 'Peaceful Sleep', titre_de: 'Schlaf', titre_it: 'Sonno sereno', categorie: 'Portraits & familles', w: 1200, h: 1800, lieu: "", annee: "", cadre: "50% 43%" },
];

// Vos séances et tirages (section « Séances »).
// prix : laissez "" pour afficher « Prix sur demande », ou écrivez-le (ex. "dès CHF 250").
// Traductions : nom_en, texte_de, prix_it… comme pour les photos.
const SERVICES = [
  { nom: "Portraits & familles", nom_en: "Portraits & families", nom_de: "Porträts & Familien", nom_it: "Ritratti & famiglie",
    texte: "Enfants, familles, maternité et nouveau-nés, en studio ou en extérieur : un shooting en douceur, à la lumière naturelle.",
    texte_en: "Children, families, maternity and newborns, in the studio or outdoors: a relaxed photo shoot in natural light.",
    texte_de: "Kinder, Familien, Schwangerschaft und Neugeborene, im Studio oder draussen: ein entspanntes Shooting bei natürlichem Licht.",
    texte_it: "Bambini, famiglie, maternità e neonati, in studio o all'aperto: uno shooting sereno, con luce naturale.",
    prix: "" },
  { nom: "Événements & anniversaires", nom_en: "Events & birthdays", nom_de: "Anlässe & Geburtstage", nom_it: "Eventi & compleanni",
    texte: "Anniversaires, fêtes, rencontres et petits événements : la journée racontée en images.",
    texte_en: "Birthdays, parties, gatherings and small events: the day told in pictures.",
    texte_de: "Geburtstage, Feste, Treffen und kleine Anlässe: der Tag in Bildern erzählt.",
    texte_it: "Compleanni, feste, incontri e piccoli eventi: la giornata raccontata per immagini.",
    prix: "" },
  { nom: "Séries & projets perso", nom_en: "Series & personal projects", nom_de: "Serien & eigene Projekte", nom_it: "Serie & progetti personali",
    texte: "Lieux, architecture, voyages, images créatives : ce que je photographie par passion. Une idée à réaliser ensemble ? Parlons-en.",
    texte_en: "Places, architecture, travel, creative images: what I photograph for the love of it. An idea to create together? Let's talk.",
    texte_de: "Orte, Architektur, Reisen, kreative Bilder: was ich aus Leidenschaft fotografiere. Eine gemeinsame Idee? Sprechen wir darüber.",
    texte_it: "Luoghi, architettura, viaggi, immagini creative: ciò che fotografo per passione. Un'idea da realizzare insieme? Parliamone.",
    prix: "" },
  { nom: "Tirages", nom_en: "Prints", nom_de: "Abzüge", nom_it: "Stampe",
    texte: "Une photo de la galerie vous plaît ? Je la fais tirer pour vous, au format de votre choix.",
    texte_en: "Like a photo from the gallery? I'll have it printed for you, in the size you choose.",
    texte_de: "Gefällt Ihnen ein Foto aus der Galerie? Ich lasse es für Sie drucken, im Format Ihrer Wahl.",
    texte_it: "Vi piace una foto della galleria? La faccio stampare per voi, nel formato che preferite.",
    prix: "" },
];
