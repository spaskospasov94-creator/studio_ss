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
  instagram: "shotbys7", // juste le pseudo, sans @ (le lien Instagram s'affiche dès qu'il est rempli)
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
  { src: "photos/poneys-enfants.jpg", titre: 'La balade', titre_en: 'The Pony Ride', titre_de: 'Der Ausritt', titre_it: 'La passeggiata', categorie: 'Nature', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/nouveau-ne-premiers-jours.jpg", titre: 'Premiers jours', titre_en: 'First Days', titre_de: 'Erste Tage', titre_it: 'Primi giorni', categorie: 'Portraits', w: 2000, h: 1333, lieu: "", annee: "" },
  { src: "photos/portrait-enfant-piscine.jpg", titre: 'Jaune soleil', titre_en: 'Sunny Yellow', titre_de: 'Sonnengelb', titre_it: 'Giallo sole', categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/portrait-petite-fille.jpg", titre: 'Douceur du matin', titre_en: 'Morning Light', titre_de: 'Morgenlicht', titre_it: 'Luce del mattino', categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/nouveau-ne-sommeil.jpg", titre: 'Sommeil', titre_en: 'Peaceful Sleep', titre_de: 'Schlaf', titre_it: 'Sonno sereno', categorie: 'Portraits', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poney-criniere.jpg", titre: 'Crinière tressée', titre_en: 'Braided Mane', titre_de: 'Geflochtene Mähne', titre_it: 'Criniera intrecciata', categorie: 'Nature', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/poney-au-pre.jpg", titre: 'Au pré', titre_en: 'In the Meadow', titre_de: 'Auf der Weide', titre_it: 'Al prato', categorie: 'Nature', w: 1333, h: 2000, lieu: "", annee: "" },
  { src: "photos/evenement-salle-bleue.jpg", titre: 'La salle en bleu', titre_en: 'The Blue Room', titre_de: 'Der blaue Saal', titre_it: 'La sala in blu', categorie: 'Événements', w: 2000, h: 1333, lieu: "", annee: "" },
  { src: "photos/evenement-jour-de-fete.jpg", titre: 'Jour de fête', titre_en: 'A Day to Celebrate', titre_de: 'Festtag', titre_it: 'Giorno di festa', categorie: 'Événements', w: 1333, h: 2000, lieu: "", annee: "" },
];

// Vos séances et tirages (section « Séances »).
// prix : laissez "" pour afficher « Prix sur demande », ou écrivez-le (ex. "dès CHF 250").
// Traductions : nom_en, texte_de, prix_it… comme pour les photos.
const SERVICES = [
  { nom: "Portraits & shootings", nom_en: "Portraits & shoots", nom_de: "Porträts & Shootings", nom_it: "Ritratti & shooting",
    texte: "Seul, en couple ou en famille, en studio comme en extérieur, à la lumière naturelle. Nouveau-nés bienvenus.",
    texte_en: "On your own, as a couple or with your family, in the studio or outdoors, in natural light. Newborns welcome.",
    texte_de: "Allein, als Paar oder mit der Familie, im Studio oder draussen, bei natürlichem Licht. Neugeborene willkommen.",
    texte_it: "Da soli, in coppia o in famiglia, in studio o all'aperto, con luce naturale. Neonati benvenuti.",
    prix: "" },
  { nom: "Nature & animaux", nom_en: "Nature & animals", nom_de: "Natur & Tiere", nom_it: "Natura & animali",
    texte: "Chevaux, poneys et animaux, paysages et grands espaces : la nature au plus près.",
    texte_en: "Horses, ponies and animals, landscapes and open spaces: nature up close.",
    texte_de: "Pferde, Ponys und Tiere, Landschaften und weite Räume: die Natur ganz nah.",
    texte_it: "Cavalli, pony e animali, paesaggi e grandi spazi: la natura da vicino.",
    prix: "" },
  { nom: "Extérieur & street", nom_en: "Outdoor & street", nom_de: "Draussen & Street", nom_it: "Esterni & street",
    texte: "En ville ou dehors, les scènes du quotidien prises sur le vif, sans mise en scène.",
    texte_en: "In the city or outside, everyday scenes caught on the spot, nothing staged.",
    texte_de: "In der Stadt oder draussen, Alltagsszenen spontan eingefangen, ohne Inszenierung.",
    texte_it: "In città o all'aperto, scene di vita colte sul momento, senza messa in scena.",
    prix: "" },
  { nom: "Événements", nom_en: "Events", nom_de: "Anlässe", nom_it: "Eventi",
    texte: "Anniversaires, fêtes, rencontres et petits événements : la journée racontée en images.",
    texte_en: "Birthdays, parties, gatherings and small events: the day told in pictures.",
    texte_de: "Geburtstage, Feste, Treffen und kleine Anlässe: der Tag in Bildern erzählt.",
    texte_it: "Compleanni, feste, incontri e piccoli eventi: la giornata raccontata per immagini.",
    prix: "" },
  { nom: "Tirages", nom_en: "Prints", nom_de: "Abzüge", nom_it: "Stampe",
    texte: "Une photo de la galerie vous plaît ? Je la fais tirer pour vous, au format de votre choix.",
    texte_en: "Like a photo from the gallery? I'll have it printed for you, in the size you choose.",
    texte_de: "Gefällt Ihnen ein Foto aus der Galerie? Ich lasse es für Sie drucken, im Format Ihrer Wahl.",
    texte_it: "Vi piace una foto della galleria? La faccio stampare per voi, nel formato che preferite.",
    prix: "" },
];
