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
  telephone: "+41 76 572 53 21", // affiché dans Contact ; laissez "" pour le masquer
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
  { src: "", titre: "Crête au crépuscule", titre_en: "Ridge at Dusk", titre_de: "Grat in der Dämmerung", titre_it: "Cresta al crepuscolo", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 6 },
  { src: "", titre: "Marée basse", titre_en: "Low Tide", titre_de: "Ebbe", titre_it: "Bassa marea", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 1 },
  { src: "", titre: "Toits à l'heure bleue", titre_en: "Rooftops at Blue Hour", titre_de: "Dächer zur blauen Stunde", titre_it: "Tetti all'ora blu", categorie: "Ville", lieu: "", annee: "", exemple: "ville", palette: 2 },
  { src: "", titre: "Dunes au matin", titre_en: "Morning Dunes", titre_de: "Dünen am Morgen", titre_it: "Dune al mattino", categorie: "Paysage", lieu: "", annee: "", exemple: "dunes", palette: 3 },
  { src: "", titre: "Sous-bois", titre_en: "Undergrowth", titre_de: "Unterholz", titre_it: "Sottobosco", categorie: "Nature", lieu: "", annee: "", exemple: "foret", palette: 4 },
  { src: "", titre: "Horizon gris", titre_en: "Grey Horizon", titre_de: "Grauer Horizont", titre_it: "Orizzonte grigio", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 5 },
  { src: "", titre: "Dernière lumière", titre_en: "Last Light", titre_de: "Letztes Licht", titre_it: "Ultima luce", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 0 },
  { src: "", titre: "Avenue la nuit", titre_en: "Avenue at Night", titre_de: "Allee bei Nacht", titre_it: "Viale di notte", categorie: "Ville", lieu: "", annee: "", exemple: "ville", palette: 7 },
  { src: "", titre: "Brume sur les pins", titre_en: "Mist over the Pines", titre_de: "Nebel über den Kiefern", titre_it: "Nebbia sui pini", categorie: "Nature", lieu: "", annee: "", exemple: "foret", palette: 8 },
  { src: "", titre: "Vallée d'hiver", titre_en: "Winter Valley", titre_de: "Wintertal", titre_it: "Valle d'inverno", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 9 },
  { src: "", titre: "Sable rouge", titre_en: "Red Sand", titre_de: "Roter Sand", titre_it: "Sabbia rossa", categorie: "Paysage", lieu: "", annee: "", exemple: "dunes", palette: 10 },
  { src: "", titre: "Port au lever", titre_en: "Harbour at Sunrise", titre_de: "Hafen bei Sonnenaufgang", titre_it: "Porto all'alba", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 11 },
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
