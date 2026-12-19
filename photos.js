// ─────────────────────────────────────────────────────────────
//  SSPhoto : vos réglages et la liste de vos photos
//  Modifiez ce fichier pour personnaliser le site.
// ─────────────────────────────────────────────────────────────

// Vos informations. Laissez une valeur vide ("") pour la masquer.
const SITE = {
  nom: "SSPhoto",
  // Votre nom tel qu'il doit apparaître (ex. "Photographies de Marie Dupont")
  signature: "Photographies de Spasko Spasov",
  // Le mot d'accueil sous le titre (laissez vide pour le texte par défaut)
  bienvenue: "",
  // Quelques lignes sur vous : ce que vous photographiez, où, avec quoi.
  apropos: "",
  ville: "Froideville, Suisse",
  email: "spaskospasov94@gmail.com",
  instagram: "", // juste le pseudo, sans @
  // Pour la page « Confidentialité et mentions légales » (obligatoire en Suisse et dans l'UE)
  responsable: "Spasko Spasov", // votre nom complet
  adresse: "Ch. du Closel 2c, 1055 Froideville, Suisse",     // adresse postale (rue, NPA, ville, pays)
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
// La première photo de la liste est mise en avant en haut de la page.
//
// Tant que « src » est vide, le site affiche une image d'exemple dessinée.
const PHOTOS = [
  { src: "", titre: "Crête au crépuscule", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 0 },
  { src: "", titre: "Marée basse", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 1 },
  { src: "", titre: "Toits à l'heure bleue", categorie: "Ville", lieu: "", annee: "", exemple: "ville", palette: 2 },
  { src: "", titre: "Dunes au matin", categorie: "Paysage", lieu: "", annee: "", exemple: "dunes", palette: 3 },
  { src: "", titre: "Sous-bois", categorie: "Nature", lieu: "", annee: "", exemple: "foret", palette: 4 },
  { src: "", titre: "Horizon gris", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 5 },
  { src: "", titre: "Dernière lumière", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 6 },
  { src: "", titre: "Avenue la nuit", categorie: "Ville", lieu: "", annee: "", exemple: "ville", palette: 7 },
  { src: "", titre: "Brume sur les pins", categorie: "Nature", lieu: "", annee: "", exemple: "foret", palette: 8 },
  { src: "", titre: "Vallée d'hiver", categorie: "Paysage", lieu: "", annee: "", exemple: "montagne", palette: 9 },
  { src: "", titre: "Sable rouge", categorie: "Paysage", lieu: "", annee: "", exemple: "dunes", palette: 10 },
  { src: "", titre: "Port au lever", categorie: "Mer", lieu: "", annee: "", exemple: "mer", palette: 11 },
];
