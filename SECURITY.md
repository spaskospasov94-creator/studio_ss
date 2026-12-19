# Politique de sécurité

Ce dépôt contient le site statique [shotbys.art](https://shotbys.art) : un portfolio de photographies
sans serveur, sans base de données, sans formulaire et sans cookies.

## Signaler une faille

Si vous découvrez un problème de sécurité sur ce site, merci de **ne pas ouvrir de ticket public**.
Utilisez plutôt le bouton **« Report a vulnerability »** de l'onglet **Security** de ce dépôt
(signalement privé), ou écrivez à spaskospasov94@gmail.com.

Merci d'indiquer la page concernée, ce que vous avez observé et, si possible, comment le reproduire.
Vous recevrez une réponse dans les 7 jours.

## Mesures en place

- Site servi uniquement en HTTPS (GitHub Pages, « Enforce HTTPS »).
- Politique de sécurité du contenu (CSP) stricte : aucun script, police ou ressource externe.
- Polices hébergées sur le site, aucun service tiers ni outil de suivi.
- Analyse automatique du code avec CodeQL et mises à jour avec Dependabot.
