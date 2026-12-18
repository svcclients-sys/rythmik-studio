# Veille tendances

Lancer : `python3 -I tools/veille/veille.py` (environ 2 min). Le rapport est écrit dans `out/veille/veille_<date>.md`.

Ce que l'outil lit automatiquement :
- **YouTube** : vidéos de moins de 4 min publiées dans les 7 derniers jours, par thème, classées par vues (outil yt-dlp, gratuit).
- **Google** : recherches en forte hausse du jour en France (flux public Google Trends).

Ce qui se fait à la main au moment de l'analyse, parce que ces réseaux bloquent l'accès automatique depuis un serveur :
- **TikTok** : TikTok Creative Center (sons et hashtags par pays) et articles de veille hebdomadaires.
- **Instagram / Facebook** : page « Audio tendance » dans l'appli Reels et articles de veille.
- **vidIQ** : de nouveau utilisable quand les crédits reviennent (06/01/2027).

Les thèmes cherchés sont dans `THEMES` en haut de `veille.py` : modifiez la liste pour suivre d'autres sujets.

Ressources graphiques téléchargées :
- `remotion/public/icons3d/` : 1 286 icônes 3D Microsoft Fluent Emoji, licence MIT (fichier de licence dans le dossier).
- Modules Remotion `@remotion/transitions` et `@remotion/lottie` (transitions et animations toutes faites).
