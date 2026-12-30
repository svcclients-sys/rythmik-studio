# Mémoire du projet — Rythmik Hits & Googjet

Je relis ce fichier au début de chaque session, en même temps que REGLES_PRODUCTION.md.
Il ne contient aucune donnée personnelle : ni e-mail, ni contenu des fichiers de voix.

## Déjà fait (à ne pas refaire)
- Vidéos 1 à 5 sur les droits musicaux (1 M d'écoutes à zéro €, avance de 500 000 €, salle pleine, tube qui rapporte 30 ans, vendre son catalogue). Programme de 2 vidéos par jour.
- Rome 30 s : **thème rejeté, ne jamais refaire ce genre.**
- 18/12/2026 : moteur Pro (src/pro/Pro.tsx), avec démo « Lil Nas X : des baskets au sang humain ? » → out/pro-montero_leger.mp4 (47 s, sans voix). En attente de l'avis de l'utilisateur.
- Outil de veille des tendances : tools/veille/veille.py (YouTube cette semaine et Google Trends FR).
- Serveur Postiz (publication gratuite) : out/serveur/install_postiz.sh et GUIDE_SERVEUR.md. Pas encore installé : on attend que l'utilisateur loue le serveur.

## Voix
- Référence de clonage = extrait « propre » de la voix de l'utilisateur (la fin du fichier, 25 s, sans nom, famille ni adresse) : voix-reference/reference.wav dans le dépôt, copiée vers voix/moi/reference.wav. Testée le 18/12 : bonne qualité. « Googjet » doit toujours être écrit phonétiquement pour le clonage.

## Vidéos de référence
- 9 vidéos analysées le 18/12 → REFERENCES.md (formats voyage, X vs Y, listes de 10, carte-titre, histoire). Toujours garder notre structure.

## Erreurs passées → leçons
- Accroches faibles et phrases pas fluides → question choc dès la 1re seconde, une idée par plan.
- Sons aléatoires (whoosh, pop, tic sur chaque plan) → l'utilisateur les a trouvés « bizarres ». Un son seulement sur un événement visible.
- Mauvaise prononciation (« .com », « Colisée » entendu « colis est », noms anglais) → sans voix si c'est risqué ; vérifier chaque phrase avec Whisper.
- La voix de l'utilisateur était trop lente → ×1,25.
- Sujets « tourisme classique » → pas de vues.

## Préférences de l'utilisateur
- Sites toujours écrits en entier : www.googjet.com, www.rythmikhits.com (« Googjet », pas « Google jet »).
- Ordre de la vidéo : teaser rapide de toutes les séquences → question choc → cloche → explications → question pour les commentaires.
- Rendu 3D, montage professionnel, musique d'ambiance.
- Préfère les outils GitHub gratuits aux abonnements. Valide chaque publication lui-même.
- Me demande de **proposer de nouveaux outils** pour améliorer les vidéos.

## Outils installés
- Projet : HyperFrames, Remotion, icônes Fluent 3D, banque de sons Mixkit (public/sons), Impeccable, Motion Skills, GSAP skills, claude-video-vision (Whisper local, rien envoyé chez Google).
- Claude Mem : installé le 18/12/2026, mémoire locale, synchronisation cloud et télémétrie désactivées.
- 18/12 (suite) : effects (56 effets, plutôt pour des vidéos face caméra), bang-motion (titres animés), explainer-styles-3d (133 styles de chaînes virales, dans vendor/doorlessai_explainer-video), faceless-* (shorts sans visage ; ses parties payantes ElevenLabs et fal ne sont pas utilisées), catalogue awesome-claude-video-skills (710 outils).
- Images réelles libres : vidéos Mixkit (mixkit.co/free-stock-video). Pexels et Pixabay sont bloqués depuis le conteneur.

## Connexions (19/12/2026)
- **Upload-Post** (forfait Basic) : profil « default » = Rythmik Hits (Instagram rythmikhits, YouTube @rythmikhits, Facebook ; **TikTok Rythmik Hits PAS connecté**). Profil « @Rythmik » = Googjet (TikTok googjet, YouTube @googjet, Instagram googjet_01, Facebook Googjet, X Googjet). Rien n'est publié sans la validation de l'utilisateur.
- **ElevenLabs** (forfait Creator, 131 000 caractères par mois, 30 voix) : aucune voix clonée pour l'instant. Le clonage se fait sur la page ElevenLabs par l'utilisateur (aucun outil ne peut envoyer l'audio).

## Sauvegarde
- Dépôt privé GitHub svcclients-sys/rythmik-studio, créé le 18/12/2026. Contenu : projet, mémoire Claude Mem (memoire/claude-mem.db), règles.
- Nouvelle session : `bash outils/installer.sh`. Fin de travail : `bash outils/sauver_memoire.sh`.
- Les fichiers de voix privés ne sont JAMAIS mis dans le dépôt : il faut les renvoyer en pièce jointe s'il faut cloner la voix à nouveau.

## À faire ensuite
- Googjet « Retard de 3 h : jusqu'à 600 € » avec le moteur Pro.
- Fally vs Ferré Gola (clash).
- Rumeur Illuminati : vérifier ce que Jay-Z a dit lui-même.
- Droits musicaux : « Ton label peut garder ta musique toute ta vie ».


## 19/12 — « Les riches ne vendent jamais leurs actions » (ProRiches)
- Moteur Pro, sans voix, néon vert, 59,4 s. out/pro-riches_leger.mp4 + pro-riches_publication.md.
- Ajout moteur : champ `disclaimer` (mention légale en haut à droite, après la cloche). Sondage : ne pas mettre de numéro dans les choix (le moteur numérote).
- ElevenLabs : toujours 0 voix dans l'espace relié (19/12 midi).
- VOIX ELEVENLABS ACTIVE (19/12) : voice_id oS9I1bxYosspiVgAAHde (« Homem africain », clone de l'utilisateur), modèle eleven_v4, une génération par phrase, puis atempo 1.25 + contrôle Whisper. Prononce bien les mots anglais (Buy, Borrow, step-up in basis) : meilleure que le clone local Chatterbox.
- Moteur Pro : champ `voice` (public/<dir>/<id>.wav + durées) ; chaque séquence s'allonge selon sa phrase ; musique ×0.45 et bruitages ×0.45 sous la voix (sinon l'accroche est masquée).
- ProRiches avec voix : out/pro-riches-voix_leger.mp4 (66,9 s).

## 24/12/2026 — Zone sûre, sous-titres, vidéos B et C
- Moteur Pro : tout le contenu est dans la zone sûre (y 220–1480, marges latérales de 130 px, centré). Logo à top 220, mention légale à top 236.
- Sous-titres mot à mot (`voice.words`), calculés à partir de l'horodatage ElevenLabs : (t − début du 1er mot) / 1,25. 3 mots ou 20 caractères maximum, chiffres et mots *étoilés* en jaune, masqués pendant les sondages.
- ProDroits (B, Rythmik Hits, histoire fictive affichée comme telle) et ProRetard (C, Googjet, règlement CE 261/2004) : voix ElevenLabs dans voix/pro-b-11 et voix/pro-c-11.
- ProJayZ (Rythmik Hits, niche mystique « Rumeur ou réalité ? ») : voix dans voix/pro-jayz-11. Présenté comme rumeur, aucune photo de l'artiste, sources NPR 2009 / Vulture 2014 / Decoded 2010 en 1er commentaire. Leçon : « aucune preuve » mal prononcé par le clone (« creuve ») → dire « zéro preuve ». Vérifier chaque ligne avec Whisper, et un doute avec le modèle medium.
- Règle validée le 24/12/2026 : mention « contenu IA » toujours cochée (TikTok + YouTube) pour les vidéos avec voix clonée ; voir REGLES_PRODUCTION.md.
- 25/12/2026 : l'utilisateur autorise la création et la publication automatiques + réponses automatiques. Procédure : AUTOPILOTE.md ; journal : memoire/journal_auto.md.
- Meilleures heures (Paris) : Rythmik Hits TikTok 20 h, Instagram 18 h, YouTube 21 h, Facebook sans données (18 h). Googjet TikTok 19 h, Instagram 17 h, YouTube et Facebook sans données (17 h).
- 25/12/2026 : Rythmik Hits = uniquement des sujets musique (règle utilisateur).

- 28/12 : bilan hebdo n°1 (memoire/bilan_2026-12-28.md). Leçon : un vrai artiste + fait choc dès la 1re phrase ; les sujets « argent » abstraits sont les flops. Heures confirmées : IG 18h, TikTok 20h, YouTube 21h. Vidéo Orelsan (Accor Arena) programmée.
- 29/12 : Tupac (Rumeur ou réalité Ép. 2, néon) + Googjet roaming (look papier) programmés ; Orelsan FB reprogrammé 12:30 après échec ; accroche à renforcer (20 % restent à 3 s).
- 30/12 : Booba défie Oli (polémique, photos libres) programmé ; Tupac YouTube reposté 12:00 après limite quota Upload-Post ; rétention 1re seconde toujours ~50 %.
