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

- Hébergement en Suisse chez Infomaniak, site servi uniquement en HTTPS (certificat Let's Encrypt).
- En-têtes de sécurité via `.htaccess` : HSTS, CSP stricte avec `frame-ancestors 'none'`,
  `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Aucun script, police ou ressource externe.
- Polices hébergées sur le site, aucun service tiers ni outil de suivi.
- Analyse automatique du code avec CodeQL et mises à jour avec Dependabot.
