# Règles de production — Rythmik Hits & Googjet (mises à jour le 18/12/2026)

## Thèmes
- **INTERDIT : les thèmes type « Rome / bons plans musée / tourisme classique ».** Ils ne font pas de vues. Ne plus jamais les refaire.
- Googjet : astuces d'aéroport et de réservation (quand réserver, bagage cabine, correspondances, retards et indemnités, surbooking).
- Rythmik Hits :
  - clashs publics ;
  - droits musicaux que l'industrie n'aime pas voir dévoilés ;
  - mystique traité en « **Rumeur ou réalité ?** ». On n'affirme jamais qu'un artiste réel appartient à une société secrète ou diabolique.

## Structure obligatoire (moteur Pro : src/pro/Pro.tsx)
1. **Teaser** : défilé très rapide de toutes les séquences, environ 0,25 s chacune.
2. **Question choc**, puis **cloche 🔔** et « ACTIVE LA CLOCHE ».
3. **Séquences** d'explication : une idée par séquence et une question d'interaction (sondage 1 ou 2) au milieu.
4. **Question finale** pour les commentaires, puis la carte de fin de la marque (site écrit en entier : www.rythmikhits.com ou www.googjet.com).

## Formats validés en plus (voir REFERENCES.md)
- Googjet « destination sous-cotée » avec images réelles libres, « X vs Y », listes de 10, carte-titre, histoire « Ne fais jamais… ».
- Sous-titres de 2 à 4 mots, mot clé en jaune ; titre fixe en haut ; « Enregistre cette vidéo » au milieu.

## Rendu
- Style 3D : icônes 3D Fluent (licence MIT), perspective, sol, particules, texte en relief, grain et vignette.
- Pas de photos de paparazzi. Pas de photos d'enfants d'artistes.

## Son
- **Aucun son sans signification.** Un son ne joue que sur un événement visible : coupe du teaser, montée vers la question, impact, cloche, transition de séquence, sondage, question finale.
- Musique de fond choisie selon le thème dans `public/sons/kit/` (Mixkit, licence gratuite, usage commercial).

## Voix
- **Si un mot risque d'être mal prononcé** (noms anglais, marques, sigles), la vidéo est **sans voix** : texte, musique et sons d'ambiance seulement.
- Si le sujet pose trop de problèmes, on ne le fait pas.
- La voix de l'utilisateur (clone local) est **accélérée ×1,25** (`atempo=1.25` dans tools/piper_voice.py).
- La voix de référence n'est jamais envoyée à un service extérieur.

## Faits et publication
- Aucun fait inventé. Un fait qui n'a qu'une seule source est formulé prudemment, sans nommer le média. Aucune spéculation sur une arrestation, une condamnation ou une maladie.
- **Règle utilisateur 30/12/2026 : on ne diffuse JAMAIS nos sources** — ni dans la vidéo (texte ou voix), ni en commentaire, ni dans la légende. Elles sont gardées en privé (journal). Pas de « selon [média] », pas de « Voix générée par IA » en commentaire (les étiquettes IA des plateformes restent activées). Pas de crédit photo à l'écran : tant que l'utilisateur n'a pas tranché, pas de photo sous licence qui exige un crédit.
- La description compte 5 hashtags et inclut « playlist dispo en bio » et @rythmikhits.
- Googjet porte la mention « Publicité · liens affiliés » (« Contenu de marque » sur TikTok).
- **Publication automatique autorisée depuis le 25/12/2026** pour Rythmik Hits et Googjet (jamais le profil Djos), selon AUTOPILOTE.md et ses garde-fous. Avant cette date : l'utilisateur validait chaque post.
- **Mention « contenu IA » toujours cochée** (règle validée par l'utilisateur le 24/12/2026) : toute vidéo avec la voix clonée ElevenLabs ou des visuels générés par IA est publiée avec `tiktokIsAiGenerated: true` sur TikTok et `youtubeContainsSyntheticMedia: true` sur YouTube (Instagram/Facebook : `instagramIsAiGenerated: true` si des visuels sont générés par IA). Par prudence, surtout sur les sujets qui concernent une vraie personne.

## Thème Rythmik Hits (règle utilisateur du 25/12/2026)
Rythmik Hits ne parle QUE de musique : artistes, sons, albums, concerts, clashs entre artistes, business et droits de la musique, conseils aux artistes. Aucun autre thème (pas de développement personnel, pas de célébrités/argent hors musique).

## Contrôle cadrage obligatoire (26/12)
Avant chaque publication : `python3 outils/verif_cadrage.py out/<video>.mp4`. Seul l'éclair blanc d'ouverture (0,5 s) peut être signalé ; tout autre signal = corriger avant de publier. Logo : public/logo-cut.png (détouré, sans chaîne), 200 px, en haut au centre.

## Photos réelles (demande utilisateur 26/12)
- L'utilisateur veut de **vraies photos propres, récentes, visage visible**, recadrées avec un look pro.
- Source : Wikimedia Commons uniquement, licences CC0 / CC BY / CC BY-SA. Vérifier sur la page du fichier : licence, auteur, date, et **pas de demande de suppression** (« nominated for deletion » = refusée).
- Refuser : photo floue, visage caché, trop ancienne s'il en existe une plus récente, photo avec un enfant, photo de presse/agence, capture de clip ou d'émission (droits d'auteur, même pour « le moment exact »).
- Téléchargement : passer par thumb.wikimedia.org (largeur 1280px, parenthèses encodées %28 %29) ; commons.wikimedia.org renvoie souvent 429.
- Look pro : `python3 outils/portrait_pro.py` (recadrage, agrandissement IA ×4, détourage BiRefNet, fond studio aux couleurs de la vidéo, fondu bas). Si la photo de scène est déjà belle, simple recadrage.
- Dans la vidéo : champ `photos` (accroche ou séquence) du moteur Pro ; crédit court affiché sur la photo + crédit complet en 1er commentaire.
- Le « moment exact » d'un sujet (sweat, clip, interview) n'est montré en photo que s'il existe une photo libre de ce moment ; sinon icône 3D.

## Styles visuels variés — GOOGJET UNIQUEMENT (demande utilisateur 26/12, précisée : « seulement sur les publications de voyage »)
- Rythmik Hits garde son style néon et ses photos en carte (le moteur force `neon` pour Rythmik).
- Chaque vidéo Pro choisit un habillage avec `look:` dans son Episode.tsx :
  - `neon` : 3D sombre, néon, sol en perspective (style historique) ;
  - `papier` : magazine crème, titres serif (Playfair Display), mots-clés surlignés, photo en bandeau déchiré ;
  - `pop` : aplat de couleur rayé, typo affiche (Anton) contour noir, ombres dures, photo en bandeau biseauté ;
  - `cinema` : noir cinéma, bandes noires, typo étroite (Bebas Neue), photo plein cadre.
- **Googjet : jamais le même habillage deux vidéos de suite.** Ordre conseillé : cinema → papier → pop → neon.
- Choisir selon le sujet : enquête / rumeur → papier ; actu rap, sortie, fuite → cinema ; astuce, voyage, liste → pop.
- Polices : public/fonts (licence SIL OFL, gratuites).

## Cadrage des photos (demande utilisateur 26/12 : « photo trop petite, cadrage professionnel »)
- Googjet : les photos s'affichent en GRAND : plein cadre (neon, cinema) ou bandeau pleine largeur (papier, pop). Plus de petite carte.
- `focus: "x% y%"` = position MESURÉE du centre du visage dans la photo (grille ou détection OpenCV), jamais devinée.
- Le moteur place le visage sous le logo et au-dessus du texte, centré horizontalement, en cadrage tête et épaules.
- Vérifier une image fixe de l'accroche ET de chaque séquence avec photo : visage entier, pas caché par le logo, la mention ou le texte.
