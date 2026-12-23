# SSPhoto : votre site portfolio

Un site de photographie simple, sans installation : quatre fichiers et un dossier.

| Fichier | Rôle |
|---|---|
| `index.html` | La page (structure) |
| `styles.css` | L'apparence (couleurs, polices, mise en page) |
| `app.js` | Le fonctionnement (galerie, filtres, plein écran, éditeur) |
| `photos.js` | **Votre contenu** : nom, textes, contact et liste des photos |
| `photos/` | **Vos images** (.jpg ou .webp) |
| `vignettes/` | Versions légères des photos (500, 800 et 1200 px), utilisées quand la photo a `leger: true` |
| `confidentialite.html`, `legal.js` | Page Confidentialité et mentions légales |
| `fonts/` | Polices hébergées sur le site |

## Modifier le site à volonté

### Méthode 1 : l'éditeur intégré (le plus simple)
1. Ouvrez le site en ajoutant **`#edition`** à la fin de l'adresse
   (ex. `https://shotbys.art/#edition`). Le bouton « Modifier le site » est caché aux visiteurs ;
   mettez `modifier: true` dans `photos.js` pour l'afficher en bas de page.
2. Changez vos textes, ajoutez, supprimez ou réordonnez vos photos.
   Le bouton **« Image… »** choisit un fichier : copiez ensuite ce fichier dans `photos/`.
3. Cliquez sur **« Copier le code de photos.js »** (ou « Télécharger photos.js »)
   et remplacez le contenu du fichier `photos.js` du site.

Vos changements restent en brouillon dans votre navigateur, visibles seulement à l'adresse `#edition`,
mais seule l'étape 3 les rend visibles pour vos visiteurs.

### Méthode 2 : modifier `photos.js` directement
Ouvrez-le avec n'importe quel éditeur de texte : chaque photo est une ligne.

```js
{ src: "photos/lac.jpg", titre: "Lac au matin", categorie: "Paysage", lieu: "Annecy", annee: "2025" },
```

- La **première** photo de la liste est la première du diaporama en haut de la page, où toutes défilent.
- Les **catégories** créent les filtres automatiquement.
- Une photo sans `src` affiche une image d'exemple dessinée.

## Confidentialité et sécurité
- La page `confidentialite.html` (politique de confidentialité et mentions légales, droit suisse nLPD et RGPD)
  reprend votre nom, votre adresse et votre e-mail depuis `photos.js` : remplissez `responsable`, `adresse` et `email`.
- Le site n'utilise ni cookies, ni statistiques, ni services externes ; les polices sont dans `fonts/`.
- Une politique de sécurité du contenu (CSP) bloque tout script ou ressource venant d'un autre site.
  Si vous ajoutez un jour un service externe (statistiques, formulaire…), il faudra l'autoriser dans la
  balise `Content-Security-Policy` de `index.html` **et** le mentionner dans la page de confidentialité.
- Le fichier `.htaccess` ajoute les en-têtes de sécurité (HTTPS forcé, HSTS, CSP, protection contre l'affichage dans un cadre).

## Conseils pour les photos
- Exportez-les en JPEG ou WebP, environ **2000 px** sur le grand côté, qualité 80 %.
- Évitez les espaces et accents dans les noms de fichiers (`coucher-soleil.jpg`).

## Voir le site sur votre ordinateur
Double-cliquez sur `index.html`.

## Mettre le site en ligne (hébergement Infomaniak)
Le site est hébergé chez Infomaniak, à l'adresse **https://shotbys.art**. Ce dépôt GitHub garde
la version de référence et l'historique de toutes les modifications.

**Fichiers à envoyer** dans le dossier du site chez Infomaniak (gestionnaire de fichiers ou FTP) :
`index.html`, `styles.css`, `app.js`, `photos.js`, `confidentialite.html`, `legal.js`,
`.htaccess`, et les dossiers `fonts/`, `photos/` et `vignettes/`.
Ne pas envoyer : `README.md`, `SECURITY.md`, `.github/`, `.git/`.

Pour préparer un ZIP prêt à envoyer :
```bash
zip -r shotbys-site.zip index.html styles.css app.js photos.js confidentialite.html legal.js .htaccess fonts photos -x "*.gitkeep"
```

**Mise en ligne automatique :** une fois les secrets FTP ajoutés dans GitHub (voir
`.github/workflows/deploy-infomaniak.yml`), chaque modification enregistrée sur GitHub est envoyée
toute seule chez Infomaniak. Suivi dans l'onglet **Actions**.

**Sans la mise en ligne automatique, après une modification** (par exemple de `photos.js` ou de nouvelles photos) : renvoyez seulement
les fichiers modifiés dans le gestionnaire de fichiers Infomaniak, en remplaçant les anciens.

**Important :** le fichier `.htaccess` force le HTTPS. Le certificat SSL doit être actif chez
Infomaniak avant de l'envoyer, sinon le site devient inaccessible.
