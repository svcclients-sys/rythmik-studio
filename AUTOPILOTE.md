# Pilote automatique Rythmik Hits / Googjet

**Autorisation de l'utilisateur, 25/12/2026** : « Je te donne autorisation de générer, créer des vidéos et poster en automatique, toi qui sais les statistiques et tu sais comment t'adapter selon le résultat de chaque vidéo postée, et répondre en automatique. »
Cette autorisation remplace la règle « l'utilisateur valide chaque post », pour les profils Upload-Post **default** (Rythmik Hits) et **@Rythmik** (Googjet) uniquement. **Jamais le profil « Djos »** (personnel).

Toutes les autres règles de REGLES_PRODUCTION.md et MEMOIRE.md restent obligatoires. En cas de doute sur un sujet ou un fait : **on saute le sujet**, on ne publie pas.

---

## Exécution quotidienne (tâche programmée, chaque jour vers 10 h 47, heure de Paris)

### 0. Préparer
1. Ajouter le dépôt `svcclients-sys/rythmik-studio` (outil add_repo), le cloner, puis lire CLAUDE.md, REGLES_PRODUCTION.md, MEMOIRE.md, AUTOPILOTE.md et `memoire/journal_auto.md`.
2. **Ne pas lancer outils/installer.sh** (il échoue dans une session neuve). Faire : `cd remotion && npm ci`, puis rendre avec `--browser-executable=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)`. Les voix générées vont dans `remotion/public/voix/<dossier>` (non versionné). La musique est dans `public/sons/kit`, les icônes dans `public/icons3d`. Whisper : `pip install -q openai-whisper` s'il manque.
3. Vérifier `memoire/pause.md` : s'il existe et contient « PAUSE », ne rien publier, envoyer une notification et s'arrêter.
4. `list_scheduled` : au maximum 2 vidéos par jour et par profil. Si une vidéo « intemporelle » est déjà programmée ce jour-là, la vidéo du jour est un **sujet du moment** programmée sur le 2ᵉ créneau : Instagram + Facebook 12 h 30, TikTok 13 h, YouTube 13 h 30 (Paris). Création autorisée tous les jours dès le 26/12/2026 (décision utilisateur du 25/12).

### 1. Mesurer (avant de créer)
- `get_analytics` pour default (TikTok, Instagram, YouTube, Facebook, page 103504295105172) et @Rythmik (page 1260837333789986).
- `get_post_analytics` / `get_history` pour les vidéos des 7 derniers jours.
- Score de chaque vidéo à 48 h (par rubrique) : `commentaires × 5 + partages × 4 + enregistrements × 3 + likes + abonnés gagnés × 10`, divisé par les vues × 1 000. Le noter dans `memoire/journal_auto.md`.

### 2. S'adapter (règles fixes)
- **Rubrique** : prendre celle du jour (tableau ci-dessous). Si une rubrique fait 2 fois de suite moins de la moitié du score moyen, la remplacer le jeudi suivant par la rubrique la meilleure du moment. Une rubrique qui fait plus de 1,5 × la moyenne passe à 2 créneaux par semaine.
- **Durée** : cible 25 à 35 s. Si la durée moyenne YouTube baisse, raccourcir de 5 s (minimum 20 s). Si la rétention monte, garder.
- **Heures** : relire `get_best_times` chaque lundi et ajuster si un réseau donne une heure avec une confiance moyenne ou haute.
- **Sujets** : priorité aux sujets demandés en commentaire (« quelle rumeur pour le prochain épisode ? »), puis aux tendances (WebSearch).
- Noter chaque décision et sa raison dans le journal.

> **Règle utilisateur du 25/12/2026 : sur Rythmik Hits, UNIQUEMENT des sujets liés à la musique** (artistes, sons, albums, concerts, clashs, business de la musique, conseils aux artistes). Rien d'autre : pas de développement personnel, pas d'argent ou de célébrités hors musique, pas de société. Un sujet qui ne parle pas de musique est refusé, même s'il fait le buzz.

| Jour | Rythmik Hits | Googjet |
|---|---|---|
| Lundi | 🔥 Sujet du moment (actu musique la plus chaude des dernières 48 h) + bilan hebdo (§ 6) | — |
| Mardi | 👁️ Rumeur ou réalité ? (épisode numéroté) | ✈️ Vidéo voyage |
| Mercredi | ⚡ Polémique musique (clash entre artistes, buzz autour d'un son, d'un album ou d'un concert) | — |
| Jeudi | 🎤 Conseils musique (argent, droits, contrats, se lancer, se faire connaître) | ✈️ Vidéo voyage |
| Vendredi | 🎧 Histoire d'un son ou d'un album (secrets de création, records, chiffres d'écoute) | — |
| Samedi | 🔥 Sujet du moment musique n° 2 ou débat « 1 ou 2 » entre deux sons / artistes | ✈️ Vidéo voyage |
| Dimanche | Post texte Facebook « question du soir » (upload_text) uniquement | — |

**Leçons des chiffres (analyse du 25/12/2026, à respecter)** : `fast: true` obligatoire dans chaque épisode (la voix doit démarrer avant 0,6 s) ; durée Rythmik 25 à 35 s maximum (4 séquences maximum) ; un vrai nom d'artiste connu + le fait choc dans la 1re phrase ; jamais de sujet hors musique.

**Formats musique demandés par l'utilisateur (25/12/2026)**, à faire tourner dans les rubriques (Vendredi en priorité, et dès qu'un sujet colle à l'actu) :
- 📝 **Paroles dévoilées** : ce que veut vraiment dire un son en anglais ou en lingala, expliqué en français. Citer au plus 1 ou 2 courtes lignes (droit de citation), jamais le texte entier ni l'audio original ; le reste en paraphrase. Traduction lingala : s'appuyer sur une source (interview de l'artiste, article, traduction publiée) ; sinon dire « traduction approximative ».
- 🎙️ **Secrets de studio** : l'histoire d'un album ou d'un son au moment où il a été créé (studio, featuring, anecdote).
- 🎧 **Révélé en podcast/interview** : un moment fort qu'un artiste a raconté lui-même dans un podcast ou une interview, avec la source exacte (émission, date) et la citation exacte.
- Zones : musique française et francophone (dont rumba/afro congolaise), Nigeria (afrobeats), et grands artistes mondiaux connus. Choisir le sujet le plus intéressant / le plus recherché du moment.

**Veille obligatoire chaque jour avant de choisir le sujet** (sans Firecrawl ni vidIQ, retirés par l'utilisateur le 25/12/2026) : WebSearch « actu rap / afro / clash / buzz musique » des dernières 48 h, pages lues avec WebFetch, et les vidéos qui marchent le mieux sur nos comptes (Upload-Post get_analytics / get_post_analytics). Si un sujet explose (beaucoup de vues en peu de temps), il **remplace** la rubrique du jour.

**Polémiques** : on raconte ce qui s'est passé et ce que chacun a dit, sources vérifiées en privé (jamais citées publiquement) ; on ne prend pas parti, on ne relaie aucune accusation non prouvée (crime, maladie, vie privée), on n'insulte personne, et on pose la question « Et toi, t'en penses quoi ? ». Pas de mineur, pas de personne privée.

### 3. Créer
1. **Recherche** : au moins 2 sources fiables pour chaque fait (WebSearch + WebFetch). Un fait à une seule source est formulé prudemment (« il dit… », « d'après lui… »), sans jamais nommer le média. Rien d'inventé.
2. **Script** : structure obligatoire (teaser rapide, question choc, cloche « ACTIVE LA CLOCHE », 3-4 explications, sondage « 1 ou 2 » au milieu, question finale). Phrases courtes.
3. **Voix** : ElevenLabs, flow DBEqbyLqN97Kfs3IhKAX, voix oS9I1bxYosspiVgAAHde, modèle eleven_v4, 1 prise par ligne, plus une ligne `endcard` : « Playlist dispo en bio. Abonne-toi sur YouTube, et rendez-vous sur www.rythmikhits.com. » (Googjet : www.googjet.com). Toujours « Googjet », jamais « Google jet ».
4. **Traitement** : chaîne ffmpeg de MEMOIRE.md (×1,25), horodatage mot à mot `(t − début) / 1,25`.
5. **Contrôle voix** : Whisper small (fr) sur chaque ligne avec 200 ms de silence ajouté. Mot douteux → Whisper medium. Mot mal prononcé → réécrire la phrase autrement et régénérer (maximum 2 essais, sinon reformuler sans ce mot).
6. **Épisode** : `remotion/src/episodes/auto-AAAAMMJJ-<slug>/` sur le modèle de `pro-jayz`, enregistré dans `src/Root.tsx`. Icônes 3D + **vraies photos libres de l'artiste** quand elles existent (voir « Photos réelles » et « Cadrage des photos » dans REGLES_PRODUCTION.md). Googjet seulement : choisir un `look` différent de la vidéo Googjet précédente (Rythmik reste en néon) (voir « Styles visuels variés »).
7. **Rendu** : `npx remotion render src/index.ts <Id> out/<slug>.mp4 --concurrency=4 --crf=20 --log=error`.
8. **Contrôle image** : planche contact 16 images avec les lignes de zone sûre (220 px, 1480 px, 960 px). Rien ne dépasse, aucun « ? » seul en début de ligne. Sinon corriger et refaire le rendu.

### 4. Publier
- create_media_upload → PUT → complete_media_upload → upload_video avec `scheduledDate` le jour même, `timezone: Europe/Paris`.
- Rythmik Hits : Instagram + Facebook 18 h (Reels), TikTok 20 h, YouTube Shorts 21 h. Googjet : Instagram + Facebook + YouTube 17 h, TikTok 19 h.
- Description : accroche + question + « 🎧 Playlist dispo en bio · ▶️ YouTube @rythmikhits · www.rythmikhits.com » + **5 hashtags**. **Aucune source publiée nulle part** (ni à l'écran, ni dans la voix, ni en légende, ni en commentaire) : les sources restent privées, uniquement dans `memoire/journal_auto.md`. Pas de `firstComment` avec sources.
- Mention IA : `tiktokIsAiGenerated: true`, `youtubeContainsSyntheticMedia: true`.
- Googjet : « Publicité · liens affiliés » dans la description, `brandContentToggle: true` sur TikTok, `youtubeHasPaidProductPlacement: true`.
- Vérifier avec `list_scheduled` que chaque créneau existe.

### 5. Consigner
- Ajouter dans `memoire/journal_auto.md` : date, sujet, rubrique, sources, durée, job_id, scores de la veille, décisions.
- Commit + push sur main (jamais voix/, clés, .env).
- Notification de fin (push) : ce qui a été programmé, les chiffres clés, tout problème.

### 6. Le lundi en plus : bilan hebdo
`memoire/bilan_AAAA-MM-JJ.md` : abonnés gagnés par réseau, commentaires, durée moyenne YouTube, portée Facebook, top 3 et flop 3 avec l'explication, décisions pour la semaine. Comparaison avec les cibles de `memoire/planning_croissance_engagement.md`.

---

## Réponses automatiques
- Gérées par les règles Upload-Post (create_autodm_rule), qui tournent en continu côté serveur.
- Lors de chaque exécution quotidienne, vérifier `list_autodm_rules` et `get_autodm_logs` : une règle en erreur est signalée dans la notification.
- Ne jamais modifier le texte d'une règle ni en créer une nouvelle sans l'accord de l'utilisateur (la plateforme exige un aperçu validé).

## Interdits absolus (même en automatique)
- Affirmer qu'un artiste appartient à une société secrète, a fait un pacte, a commis un crime ou est malade.
- Photo non libre (presse, Instagram, Getty, capture de clip), photo d'enfant (filles de Fally, Blue Ivy…), photo de paparazzi ou de vie privée, photo floue ou visage caché.
- Chanson protégée dans le rendu.
- Montage financier illégal ; tout sujet fiscal finit par « Ceci n'est pas un conseil fiscal, parle à un expert-comptable ».
- Publier sur le profil Djos ; payer quoi que ce soit hors crédits ElevenLabs déjà inclus dans l'abonnement.
- Si les crédits ElevenLabs restants passent sous 15 000 : ne plus générer, prévenir l'utilisateur.

## Arrêter le pilote
L'utilisateur peut dire « stop » dans la conversation, ou créer `memoire/pause.md` contenant « PAUSE ».

### Leçons analyse 25/12 (toutes plateformes)
- Pics = artistes connus + actu chaude : rap FR (Ninho, Laylow, Bigflo & Oli, MC Solaar, Tiakola) et rumba congolaise (Fally, Ferré Gola, Innoss'B).
- Cible engagée : hommes 18–34 francophones (FR, RDC, Cameroun, Côte d'Ivoire, Maroc).
- Jamais deux fois la même vidéo sur la page Facebook (doublons Djos + page = pénalité).
- Rendu : `--crf=16 --jpeg-quality=100`, icônes 3D en haute définition (public/icons3d agrandies ×4, originaux dans icons3d_lr).
