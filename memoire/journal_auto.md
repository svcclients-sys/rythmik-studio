# Journal du pilote automatique

Une entrée par exécution : date, sujet, rubrique, sources, durée, job_id, scores à 48 h, décisions.

## Référence de départ (25/12/2026, 30 jours)
- Rythmik Hits : TikTok 182 abonnés, 13 565 vues, 10 commentaires · Instagram 8 012 abonnés, portée 5 539, 2 commentaires · YouTube 13 500 abonnés, 6 633 vues, durée moyenne 9 s · Facebook 413 766 abonnés, portée 6 422.
- Googjet : TikTok 2 · Instagram 443 · Facebook 13 · YouTube 8.
- Déjà programmé : 25/12 (A riches, C retard Googjet), 26/12 (B droits), 27/12 (Jay-Z). Le pilote démarre le 28/12.

## 25/12/2026 : mise en place
- Tâche programmée trig_01UdFr1iREKUtK4uBSCAGek1, chaque jour 10 h 47 (Paris), session neuve, notification push.
- À faire par l'utilisateur sur la page de la tâche : ajouter les connecteurs Upload-Post, ElevenLabs, Firecrawl, vidIQ et le dépôt rythmik-studio.
- Réponses automatiques (TikTok, YouTube, Instagram, Facebook de Rythmik Hits) : aperçus prêts, en attente de l'accord de l'utilisateur sur les textes.
- 25/12 soir : l'utilisateur veut des sujets du moment, polémiques, conseils musique et développement personnel → rubriques mises à jour dans AUTOPILOTE.md. Réponses automatiques ACTIVÉES : TikTok rule_eb6d5c3273a047b8b7a5011d, YouTube rule_c1edbf23d90b489c98861212, Instagram rule_5c66bc27375444ca94d73f41, Facebook rule_e9f6984ea4684f89b49ae129.
- 25/12 22 h UTC : test de la tâche en session neuve → connecteurs et push GitHub indisponibles. Tâche trig_01UdFr1iREKUtK4uBSCAGek1 DÉSACTIVÉE. Remplacée par trig_01DyTnry7gx3SusrzMfqTNqx, qui lance le passage quotidien (10 h 47 Paris) dans la session principale, où connecteurs et dépôt fonctionnent.
- 25/12 23 h : l'utilisateur veut commencer tout de suite. Restriction « rien avant le 28/12 » supprimée ; 2ᵉ créneau midi pour les sujets du moment.
- 25/12 23 h : NOUVELLE RÈGLE utilisateur : « Sur Rythmik tout ce qui a à voir avec la musique, rien d'autre ». Développement personnel retiré, vendredi = histoire d'un son/album ; polémiques limitées au monde de la musique. Vidéos déjà programmées (droits « 1 million de vues… 0 € », Jay-Z, CODE NOIR) : toutes musique, conservées.
- 25/12 23 h : nouveaux formats musique demandés : paroles EN/lingala expliquées en français, secrets de studio, révélations d'artistes en podcast ; zones France/francophone, Nigeria, stars mondiales → ajoutés dans AUTOPILOTE.md.

## Analyse 25/12 23 h (demande utilisateur : « les vidéos Rythmik ne ramènent pas le public »)
| Vidéo (Rythmik) | Durée | TikTok vues | restent à 2 s | temps moyen | Facebook | Instagram |
|---|---|---|---|---|---|---|
| Tiakola tournée (21/12) | 25 s | 1 832 | 50 % | 4,5 s | — | — |
| Tiakola concert Abidjan (21/12) | 34 s | 906 (21 % par recherche) | 44 % | 4,8 s | 276 vues | — |
| Contrat label 3 clauses (24/12) | 46 s | 721 | 34 % | 6,8 s | — | — |
| Milliardaires (25/12, hors musique) | 67 s | 388 | 20 % | 3,1 s | 29 vues | 59 vues, 72 % zappé |
Constats :
1. On perd 50 à 80 % des gens avant 2 s. Cause trouvée : le teaser du moteur Pro durait ~1,5 s (6 flashs × 7 images) en silence avant la voix (voix à 1,9 s), et sa 1re image montrait le dernier mot (« SIGNALE ») sans rapport avec le sujet.
2. Plus c'est long, moins ça marche : 25 s > 34 s > 46 s > 67 s.
3. Un vrai nom d'artiste dans l'accroche marche (Tiakola : meilleures vues, 21 % via la recherche). Hors musique (milliardaires) = pire score → confirme la règle « musique uniquement ».
4. Facebook : page de 413 000 abonnés mais portée 6 000/30 j ; nos reels font 29 à 276 vues. Les profils Upload-Post « default » ET « Djos » publient sur la MÊME page Facebook (103504295105172, « Djos delas »).
5. 100 % des vues TikTok viennent de non-abonnés : le compte n'a pas encore de communauté (182 abonnés).
Décisions appliquées : moteur Pro option `fast: true` (teaser 3 images/flash, voix dès 0,5 s) obligatoire ; vidéos Rythmik 25 à 35 s max ; nom d'artiste + fait choc dans la 1re seconde ; CODE NOIR raccourci (2 séquences retirées).

## 25/12 soir — Analyse croisée des réseaux (demande utilisateur) + design
**Ce qui a marché (pics)** : TikTok 2–6/12 = actu rap FR (Bigflo & Oli, MC Solaar, Laylow, Ninho) ; 6–9/12 = rumba congolaise (Ferré Gola vrai nom, Innoss'B vs Fally, agenda Fally) ; 21/12 = Tiakola. → **Artistes connus + actu chaude + Congo/France**.
**Ce qui n'a pas marché** : sujets hors musique (milliardaires 388 vues, procrastination), vidéos > 45 s, démarrage lent (50–80 % partent avant 2 s).
**Facebook** : 413 k abonnés mais portée 6 k/30 j ; les Reels 29–276 vues. Doublons : anciennes vidéos postées 3× (profil Djos + page) → l'algorithme pénalise. Ne jamais poster la même vidéo deux fois sur la page.
**Instagram** : 94 % de portée hors abonnés ; public engagé = hommes 18–34 francophones (FR, CD, CM, CI, MA).
**YouTube** : 13,5 k abonnés, vue moyenne 11 s → les 3 premières secondes décident tout.
**Design corrigé** : logo centré en haut (y=222, 100 px), mention légale centrée, icône d'accroche 380 px, démarrage voix immédiat (fast), icônes 3D agrandies ×4 (EDSR) car sources 256 px floues, rendu CRF 16 + JPEG 100.
**Règles ajoutées** : 1re phrase = nom d'artiste + fait choc ; 25–35 s ; 4 temps max ; priorité rap FR / rumba congolaise / afro (Nigeria) ; jamais de doublon.

## 26/12 nuit — Logo et outils design
- Logo détouré avec **rembg (modèle BiRefNet, gratuit)** : public/logo-cut.png, **sans la chaîne** (demande utilisateur). Version avec chaîne gardée : logo-cut-avec-chaine.png.
- Logo affiché 200 px (au lieu de 100) en haut au centre, lueur dorée ; aussi sur l'écran de fin. Googjet 100 px.
- Icônes et mention décalées vers le bas pour ne pas toucher le logo.
- Nouvel outil **outils/verif_cadrage.py** : vérifie automatiquement qu'aucun texte/logo n'est sous l'interface TikTok/Reels/Shorts (haut, bas, boutons à droite). À lancer sur chaque vidéo avant publication. Il a trouvé « GAZO ET » sous les boutons → marges des textes passées à 130 px.
- CODE NOIR, bagage, Jay-Z re-rendus et reprogrammés (anciennes versions annulées).

## 26/12 (4h) — Vraies photos
- Demande utilisateur : vraies photos propres, récentes, visage visible, recadrées avec un look pro.
- CODE NOIR : photo de Gazo (Papillons de Nuit 2023, Selbymay, CC BY-SA 4.0). Freeze Corleone cache son visage : aucune photo libre exploitable, donc pas de photo de lui.
- Jay-Z : photo du Sénat de New York (19/05/2025, CC BY 2.0), détourée sur fond studio violet (outils/portrait_pro.py). Refusée : la version « (cropped) », licence contestée, en cours de suppression.
- Les moments précis (sweat, clip) sont protégés par le droit d'auteur : aucune photo libre, on garde les icônes 3D.
- Vidéos refaites, reprogrammées aux mêmes heures, crédit photo ajouté au 1er commentaire. Anciennes versions annulées.

## 26/12 (5h) — Vraies photos dans Googjet valise
- Accroche : tapis à bagages de l'aéroport de Madrid-Barajas (photo Draceane, 10/08/2026, CC BY-SA 4.0). Recadrée sur la valise, sans visage de passager.
- Passage « bagage en retard » : tapis vide à l'aéroport d'Helsinki (photo AleWi, 25/12/2023, CC BY-SA 4.0).
- Moteur : quand une vidéo affiche la mention « Publicité · liens affiliés », la carte photo descend pour ne plus la chevaucher.
- Reprogrammé au profil @Rythmik : 17h (IG+FB+YT) et 19h (TikTok), crédit photo ajouté au 1er commentaire. Anciennes versions annulées.

## 26/12 (6h) — Nouveaux styles visuels (Googjet uniquement)
- 4 habillages dans le moteur Pro : neon, papier, pop, cinema (polices libres OFL dans public/fonts).
- Précision de l'utilisateur : les nouveaux styles sont SEULEMENT pour Googjet. Rythmik Hits garde le néon et les photos en carte (forcé dans le moteur). CODE NOIR et Jay-Z restent comme programmés.
- L'utilisateur trouve le nouveau visuel réussi et demande de le développer : fond qui change de couleur à chaque séquence, balayage de couleur entre les séquences, icône principale sur disque autocollant.
- Googjet photos en GRAND (plein cadre ou bandeau), visage mesuré et placé sous le logo.
- Googjet valise refaite en style « pop », reprogrammée à 17h (IG+FB+YT) et 19h (TikTok) ; anciennes versions annulées.
- verif_cadrage signale les bords quand une photo remplit l'écran : c'est normal, les textes restent dans la zone sûre.

## 26/12 (7h) — Googjet : image stable, plus nette, changements de plan
- Retours de l'utilisateur : « l'image fuit, pas stable, qualité pas améliorée » puis « change de plan et d'angle, mouvement fluide, action intense ».
- Photos refaites depuis les originaux en haute définition (Madrid 4080 px, Helsinki 1920 px). Nouvelle photo : valise déchirée (formulanone, CC BY-SA 2.0), recadrée sans étiquette.
- Photo du guichet bagages de Toronto écartée : visages d'employés et de passagers, logos de compagnies.
- Moteur : plus de zoom permanent ni de secousse sur les photos Googjet ; grain réduit. Chaque photo donne 2 ou 3 plans (large qui avance, gros plan, panoramique) avec un mouvement adouci, reliés par un balayage rapide avec flou de mouvement et un petit éclair.
- Valise reprogrammée sur @Rythmik : IG+FB+YT à 17h (e752fdc3…), TikTok à 19h (1c0f31f9…). Anciennes versions annulées.

## 26/12 (7h40) — Photo valise mal placée (retour utilisateur)
- Problème : photo trop recadrée (on ne voyait que du tissu noir, la déchirure était cachée sous le logo).
- Correction : nouveau mode photo « contain » dans le moteur (photo entière, fond flou de la même photo), focus mesuré sur la déchirure (54 % 62 %), puis gros plan sur la déchirure. Étiquette floutée avec un masque adouci.
- Règle : une photo d'OBJET doit rester reconnaissable sur le premier plan ; ne jamais recadrer au point de perdre l'objet ; le détail important doit être sous le logo.
- Reprogrammé sur @Rythmik : IG+FB+YT à 17h (c9b23b7b…), TikTok à 19h (c690c32f…). Anciennes versions annulées.

## 26/12 (10h50) — Passage quotidien du pilote (samedi)
- Pause : non. Créneaux du jour déjà pleins → **aucune nouvelle vidéo créée** (règle : 2 vidéos/jour/profil max).
  - Rythmik Hits : CODE NOIR (12h30/13h/13h30) + « 1 million de vues… 0 € » (18h/20h/21h). Post photo Asake IG 15h.
  - Googjet : « Barcelone : 4 expériences » publiée à 5h sur 6 réseaux (IG, FB, TikTok, X, Pinterest, YouTube) par une autre session/automatisation, + valise (17h/19h).
- **Correctif** : les 3 publications « 1 million de vues… 0 € » n'avaient pas l'étiquette IA (règle obligatoire) → reprogrammées avec l'étiquette aux mêmes heures (IG+FB f2d40f28…, TikTok 7d09f62e…, YouTube ebdbae40…), anciennes annulées.
- **À signaler** : la vidéo Barcelone n'affiche pas « Publicité · liens affiliés » alors qu'elle renvoie vers un guide en 1er commentaire ; pas d'étiquette IA vérifiable. Pas créée par le pilote : à vérifier par l'utilisateur.
- Chiffres (30 j) Rythmik : TikTok 184 abonnés, 14 772 vues ; Instagram 8 015 abonnés, portée 5 599 ; YouTube 13 500 abonnés, 10 515 vues, durée moyenne 11 s, +10 abonnés nets ; Facebook portée 6 188. Googjet : TikTok 5 586 vues, Instagram 445 abonnés, Facebook 13 abonnés.
- Score à 48 h non calculable : les vidéos du 25/12 n'ont pas encore leurs chiffres par post (séries à 0 les 25-26/12, données en retard).
- Réponses automatiques : 4 règles actives, aucune erreur ; Facebook ne reçoit encore aucun commentaire (normal si la page est calme). 0 réponse envoyée à ce jour.
- Décisions : rien à changer avant le bilan de lundi ; demain dimanche = post texte Facebook « question du soir » + Jay-Z déjà programmé.

## 27/12 (10h55) — Passage quotidien du pilote (dimanche)
- Pause : non. Dimanche = post texte Facebook uniquement → « Question du soir : un seul album pour toute ta vie ? » programmé à 21h30 (page Rythmik Hits, job 8c704171…). Aucune vidéo créée.
- Déjà programmé : Jay-Z « Rumeur ou réalité ? » IG+FB 18h, TikTok 20h, YouTube 21h (étiquettes IA présentes).
- Chiffres 30 j Rythmik : TikTok 188 abonnés (+4), 16 482 vues ; Instagram 8 017 abonnés, portée 5 804 (pic 296 le 26/12) ; YouTube 10 656 vues, +12 abonnés nets, durée moyenne 11 s ; Facebook portée 6 640, 551 le 26-27/12 (meilleure journée depuis le 09/12).
- Réponses automatiques : TikTok 1 réponse, YouTube 2 réponses, Instagram 3 commentaires déclenchés mais 0 message envoyé (à surveiller), Facebook rien reçu. Aucune erreur.
- Toujours en attente de l'utilisateur : mention « Publicité · liens affiliés » sur la vidéo Barcelone.
- Bilan hebdo demain lundi.
- 27/12 (11h) : mention « Publicité · liens affiliés » ajoutée sur Barcelone (validée par l'utilisateur) : Facebook ✔, YouTube ✔ (+ placement de produit payé + étiquette IA). X refusé (édition impossible après le délai, sans X Premium). Instagram, TikTok, Pinterest : légende non modifiable une fois publiée.
- 27/12 : commentaire « Publicité · liens affiliés » publié sous Barcelone sur Instagram et TikTok (validé par l'utilisateur).
- 27/12 (14h) ⚠️ ERREUR découverte : « 1 million de vues… 0 € » publiée EN DOUBLE le 26/12 sur Instagram, Facebook et TikTok. Les anciennes versions sans étiquette IA (jobs d24c8833 IG+FB, a7ddce2c TikTok) sont parties malgré l'annulation (annulation trop tardive / coupée par un redémarrage). Doublons : IG 17948774112399903, FB reel 4595125114074108, TikTok 7723689645040602407. Suppression proposée à l'utilisateur.
  Leçon : après chaque cancel_scheduled, relire list_scheduled pour vérifier que le job a vraiment disparu.

## Lundi 28/12/2026 — pilote auto
- Pause : non. ElevenLabs : 11 265 / 131 000 caractères utilisés avant le jour (+~200) → OK.
- Veille : Tiakola (bousculade de Yaoundé) écarté (drame, faits encore mouvants) ; Fally Ipupa Abidjan écarté (chiffres de foule contradictoires). **Choisi : Orelsan, record de 15 concerts à l'Accor Arena (9→28/12)**, vérifié sur 3 sources (page Accor Arena, Radioactu 09/12, Vibration 03/12).
- Voix : 6 répliques, clone ×1,25, contrôle Whisper OK. Photos : Selbymay, Papillons de nuit 2023, CC BY-SA 4.0 (P2N2023Orelsan_01 et _04), recadrées, crédit à l'écran + 1er commentaire.
- Épisode `auto-20261228-orelsan` (AutoOrelsan), 30,6 s, cadrage OK (verif_cadrage + planche 16 images).
- Programmé sur **default** avec étiquette IA : IG+FB 18h (job 105bd163…), TikTok 20h (3e6f1371…), YouTube 21h (c849fbc5…). Vérifié par list_scheduled (3 jobs, aucun doublon).
- Bilan hebdo écrit : memoire/bilan_2026-12-28.md.
- À surveiller : AutoDM Instagram (4 déclenchements, 0 envoi). Doublons « 1 million de vues » du 26/12 : suppression toujours en attente de l'accord de l'utilisateur.

## Mardi 29/12/2026 (pilote auto)
- **Chiffres de la veille (Orelsan, 28/12)** :
  - TikTok : 1 790 vues, 43 j'aime, 1 commentaire, 4 favoris, 0 abonné, visionnage moyen 3,04 s, 20 % des spectateurs restent à 3 s. Score ≈ 33.
  - Instagram : 129 vues, 7 j'aime, 1 commentaire, 59 % de spectateurs qui passent. Score ≈ 93.
  - YouTube : LQcaXFj9eMU, publié avec ~11 h de retard (quota YouTube probable).
  - Facebook : job IG+FB 105bd163 échoué sans erreur claire. Reprogrammé sur FB seul à 12:30 (job 52aacf7b), texte au passé.
- **Décision** : l'accroche perd 80 % des gens en 3 s. Mettre une question choc et un visuel fort dès la 1re seconde. Tupac : fantôme + « Rumeur ou réalité ? » immédiat.
- **Rythmik (default)** : « Tupac serait encore vivant ? » Rumeur ou réalité Ép. 2. Look néon rouge, musique mystere2, icônes seules (aucune photo libre et nette de Tupac sur Commons).
  - Sources : Wikipédia EN « Tupac Shakur » et « The Don Killuminati », Booska-P 13/09/2016. Aucun nombre d'albums posthumes (les sources ne s'accordent pas).
  - Programmé : IG 18:00 (6308563…), FB 18:00 (8070495…), TikTok 20:00 (70a8d8e…), YouTube 21:00 (2d661b7…).
- **Googjet (@Rythmik)** : « En Europe, ton forfait comme chez toi » (roaming). Look **papier**, photos Madrid et Helsinki (CC BY-SA).
  - Sources : Commission européenne et Your Europe. Suisse non citée.
  - Programmé : IG+YouTube 17:00 (cc7ac41…), FB 17:00 (c621cec…), TikTok 19:00 (b9b29ca…, brandContentToggle).
- **Contrôles** :
  - Voix vérifiée avec Whisper medium : OK.
  - Cadrage : textes dans la zone sûre. Seuls la texture papier et les filets de bord sont signalés. Sous-titres de fin raccourcis pour éviter un « ? » orphelin.
- **Problèmes à suivre** :
  - autoDM IG : 0 message envoyé.
  - YouTube en retard.
  - Doublons « 1 million de vues… 0 € » : suppression toujours en attente de l'accord de l'utilisateur.

## Mercredi 30/12/2026 (pilote auto)

**Chiffres de la veille**
- Tupac (Rumeur ou réalité, épisode 2) :
  - TikTok : 732 vues, 4 j'aime, 4 favoris, +1 abonné, 3,21 s de visionnage moyen. Il reste 48 % de spectateurs à 1 s et 21 % à 3 s. Score ≈ (0 + 3 + 12 + 4 + 5) / 732 × 1000 ≈ 33.
  - Instagram : 61 vues, 1 j'aime, 1 commentaire, 1 enregistrement, 63 % de spectateurs qui passent la vidéo.
  - Facebook : publié à 18h.
  - YouTube : ÉCHEC. La limite quotidienne YouTube d'Upload-Post (partagée par tous ses clients) a été atteinte. Republié aujourd'hui à 12:00 (job 1f8a347b).
- Googjet (forfait en Europe) :
  - TikTok : 502 vues, 1,88 s de visionnage moyen. Il reste 42 % de spectateurs à 1 s.
  - Instagram : 5 vues.
  - YouTube : 8 vues.
  - Facebook : publié.
  - Le format « conseil roaming » fonctionne mal : il faut une accroche plus concrète (un prix, une anecdote).
- Orelsan sur Facebook : bien publié le 29/12 à 12:30 (reel 30070264969304319).

**Décision**
- Le problème vient toujours de la 1re seconde : la moitié des gens partent. Aujourd'hui, j'ai mis une vraie photo de l'artiste dès l'accroche et un sujet chaud (clash d'actualité).
- Piste moteur, à faire : faire démarrer l'aperçu rapide du début sur la photo et la question, plutôt que sur un mot ou une icône.

**Rythmik (profil default)**
- Sujet : « Booba défie Oli » (polémique du mercredi), avec photos libres de Booba (Arnaud.scherer) et de Bigflo & Oli (Alexianebreton), sous licence CC BY-SA.
- Source unique attribuée : Rap2France, 29 et 30/12 (stories Instagram relayées). Aucune insulte ni aucun pronostic repris.
- Programmé :
  - Instagram 18:00 (bc0b60bb) ;
  - Facebook 18:00 (17f17254) ;
  - TikTok 20:00 (25d102fb) ;
  - YouTube 21:00 (2ff92197).

**Contrôles**
- Voix vérifiée avec Whisper medium : OK.
- Outil de vérification du cadrage : OK, aucun élément dans les zones cachées.

**Problèmes**
- Limite YouTube d'Upload-Post : deux publications YouTube sont prévues aujourd'hui, avec un risque de nouvel échec.
- Doublons « 1 million de vues… 0 € » : toujours en attente de l'accord de l'utilisateur.
