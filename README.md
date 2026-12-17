# SSPhoto : votre site portfolio

Un site de photographie simple, sans installation : quatre fichiers et un dossier.

| Fichier | Rôle |
|---|---|
| `index.html` | La page (structure) |
| `styles.css` | L'apparence (couleurs, polices, mise en page) |
| `app.js` | Le fonctionnement (galerie, filtres, plein écran, éditeur) |
| `photos.js` | **Votre contenu** : nom, textes, contact et liste des photos |
| `photos/` | **Vos images** (.jpg ou .webp) |

## Modifier le site à volonté

### Méthode 1 : l'éditeur intégré (le plus simple)
1. Ouvrez le site et cliquez sur **« Modifier le site »** en bas de page
   (ou ajoutez `#edition` à la fin de l'adresse).
2. Changez vos textes, ajoutez, supprimez ou réordonnez vos photos.
   Le bouton **« Image… »** choisit un fichier : copiez ensuite ce fichier dans `photos/`.
3. Cliquez sur **« Copier le code de photos.js »** (ou « Télécharger photos.js »)
   et remplacez le contenu du fichier `photos.js` du site.

Vos changements restent visibles dans votre navigateur même sans cette dernière étape,
mais seule l'étape 3 les rend visibles pour vos visiteurs.

### Méthode 2 : modifier `photos.js` directement
Ouvrez-le avec n'importe quel éditeur de texte : chaque photo est une ligne.

```js
{ src: "photos/lac.jpg", titre: "Lac au matin", categorie: "Paysage", lieu: "Annecy", annee: "2025" },
```

- La **première** photo de la liste est mise en avant en haut de la page.
- Les **catégories** créent les filtres automatiquement.
- Une photo sans `src` affiche une image d'exemple dessinée.

Quand le site est terminé, mettez `modifier: false` dans `photos.js` pour cacher le bouton.

## Conseils pour les photos
- Exportez-les en JPEG ou WebP, environ **2000 px** sur le grand côté, qualité 80 %.
- Évitez les espaces et accents dans les noms de fichiers (`coucher-soleil.jpg`).

## Voir le site sur votre ordinateur
Double-cliquez sur `index.html`.

## Mettre le site en ligne (gratuit)
- **GitHub Pages** : déposez ce dossier dans un dépôt GitHub, puis Settings → Pages.
- **Netlify Drop** (app.netlify.com/drop) : glissez-déposez le dossier.
