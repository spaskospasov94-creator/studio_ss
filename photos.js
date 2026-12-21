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
  instagram: "", // juste le pseudo, sans @ (le lien Instagram s'affiche dès qu'il est rempli)
  // Votre portrait pour « À propos » (ex. "photos/portrait.jpg"). Vide : une de vos photos s'affiche.
  portrait: "",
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
//    categorie: Paysage, Mer, Ville, Nature… (crée les filtres automatiquement)
//    lieu, annee : facultatifs
//    titre_en, titre_de, titre_it : le titre en anglais, allemand, italien (facultatifs)
// La première photo de la liste est mise en avant en haut de la page.
//
// Tant que « src » est vide, le site affiche une image d'exemple dessinée.
const PHOTOS = [
  { src: "photos/portrait-enfant-ete.jpg", titre: "Éclat d'été", titre_en: 'Summer Light', titre_de: 'Sommerlicht', titre_it: "Luce d'estate", categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/portrait-bebe-bord-eau.jpg", titre: "Au bord de l'eau", titre_en: 'By the Water', titre_de: 'Am Wasser', titre_it: "In riva all'acqua", categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poneys-enfants.jpg", titre: 'La balade', titre_en: 'The Pony Ride', titre_de: 'Der Ausritt', titre_it: 'La passeggiata', categorie: 'Animaux', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/nouveau-ne-premiers-jours.jpg", titre: 'Premiers jours', titre_en: 'First Days', titre_de: 'Erste Tage', titre_it: 'Primi giorni', categorie: 'Nouveau-né', w: 2000, h: 1333, lieu: "", annee: "" },
  { src: "photos/portrait-enfant-piscine.jpg", titre: 'Jaune soleil', titre_en: 'Sunny Yellow', titre_de: 'Sonnengelb', titre_it: 'Giallo sole', categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/portrait-petite-fille.jpg", titre: 'Douceur du matin', titre_en: 'Morning Light', titre_de: 'Morgenlicht', titre_it: 'Luce del mattino', categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/portrait-deux-hommes.jpg", titre: 'Entre nous', titre_en: 'Side by Side', titre_de: 'Zu zweit', titre_it: 'Fianco a fianco', categorie: 'Portraits', w: 2000, h: 1333, lieu: "", annee: "" },
  { src: "photos/nouveau-ne-sommeil.jpg", titre: 'Sommeil', titre_en: 'Peaceful Sleep', titre_de: 'Schlaf', titre_it: 'Sonno sereno', categorie: 'Nouveau-né', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poney-criniere.jpg", titre: 'Crinière tressée', titre_en: 'Braided Mane', titre_de: 'Geflochtene Mähne', titre_it: 'Criniera intrecciata', categorie: 'Animaux', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poney-au-pre.jpg", titre: 'Au pré', titre_en: 'In the Meadow', titre_de: 'Auf der Weide', titre_it: 'Al prato', categorie: 'Animaux', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poney-preparatifs.jpg", titre: 'En selle', titre_en: 'In the Saddle', titre_de: 'Im Sattel', titre_it: 'In sella', categorie: 'Animaux', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/evenement-salle-bleue.jpg", titre: 'La salle en bleu', titre_en: 'The Blue Room', titre_de: 'Der blaue Saal', titre_it: 'La sala in blu', categorie: 'Événements', w: 2000, h: 1333, lieu: "", annee: "" },
  { src: "photos/evenement-jour-de-fete.jpg", titre: 'Jour de fête', titre_en: 'A Day to Celebrate', titre_de: 'Festtag', titre_it: 'Giorno di festa', categorie: 'Événements', w: 1333, h: 2000, lieu: "", annee: "" },
];

// Vos séances et tirages (section « Séances »).
// prix : laissez "" pour afficher « Prix sur demande », ou écrivez-le (ex. "dès CHF 250").
// Traductions : nom_en, texte_de, prix_it… comme pour les photos.
const SERVICES = [
  { nom: "Portraits", nom_en: "Portraits", nom_de: "Porträts", nom_it: "Ritratti",
    texte: "Seul, en couple ou en famille, dehors ou chez vous, avec une lumière naturelle.",
    texte_en: "On your own, as a couple or with your family, outdoors or at home, in natural light.",
    texte_de: "Allein, als Paar oder mit der Familie, draussen oder bei Ihnen zu Hause, mit natürlichem Licht.",
    texte_it: "Da soli, in coppia o in famiglia, all'aperto o a casa vostra, con luce naturale.",
    prix: "" },
  { nom: "Événements", nom_en: "Events", nom_de: "Anlässe", nom_it: "Eventi",
    texte: "Mariages, anniversaires, fêtes et rencontres : la journée racontée en images.",
    texte_en: "Weddings, birthdays, parties and gatherings: the day told in pictures.",
    texte_de: "Hochzeiten, Geburtstage, Feste und Treffen: der Tag in Bildern erzählt.",
    texte_it: "Matrimoni, compleanni, feste e incontri: la giornata raccontata per immagini.",
    prix: "" },
  { nom: "Entreprises", nom_en: "Businesses", nom_de: "Unternehmen", nom_it: "Aziende",
    texte: "Portraits d'équipe, lieux et produits pour votre site et vos réseaux.",
    texte_en: "Team portraits, places and products for your website and social media.",
    texte_de: "Teamporträts, Räume und Produkte für Ihre Website und Ihre sozialen Netzwerke.",
    texte_it: "Ritratti del team, luoghi e prodotti per il vostro sito e i vostri social.",
    prix: "" },
  { nom: "Tirages", nom_en: "Prints", nom_de: "Abzüge", nom_it: "Stampe",
    texte: "Une photo de la galerie vous plaît ? Je la fais tirer pour vous, au format de votre choix.",
    texte_en: "Like a photo from the gallery? I'll have it printed for you, in the size you choose.",
    texte_de: "Gefällt Ihnen ein Foto aus der Galerie? Ich lasse es für Sie drucken, im Format Ihrer Wahl.",
    texte_it: "Vi piace una foto della galleria? La faccio stampare per voi, nel formato che preferite.",
    prix: "" },
];
