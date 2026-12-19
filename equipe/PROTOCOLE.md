# Protocole de l'équipe IA — Googjet & Rythmik Hits

## L'équipe (fichiers dans `.claude/agents/`)
| Agent | Rôle |
|---|---|
| `directeur-general` | Fixe les priorités, dirige les 4 autres, vérifie et écrit le rapport avec les décisions à valider |
| `contenu-design` | Sujets, scripts, vidéos, articles, visuels, design des sites |
| `communication-pub` | Calendrier de publication, posts, réponses, campagnes pub, relations presse et partenaires |
| `prospection` | Clients, annonceurs, sponsors, affiliation, concurrence |
| `juridique-compta` | Conformité (RGPD, pub, droits, diffamation), contrats, budget et finances |

## Rythme
Une tâche planifiée lance l'équipe toutes les 6 heures. Chaque passage produit un rapport dans `equipe/rapports/`.
Le travail est poussé sur la branche **`equipe-ia`**, jamais directement sur `main`.

## Règle d'or : l'équipe propose, le propriétaire décide
Sans le « OUI » du propriétaire, l'équipe ne fait jamais : publication, envoi d'e-mail ou de message, dépense, campagne lancée, contrat accepté, mise en ligne d'une modification de site, fusion dans `main`.

## Comment le propriétaire répond
Dans `equipe/DECISIONS.md` (ou directement dans la conversation) : `D-<numéro> : OUI`, `NON` ou `MODIFIER : ...`.
Au passage suivant, le directeur lit ces réponses et prépare l'exécution de ce qui a été validé.

## Modèle de rapport
```
# Rapport du <date> à <heure>
## En bref (3 lignes maximum)
## Ce que l'équipe a fait
## Chiffres (si disponibles)
## Décisions à prendre
- D-<n> : <proposition> — pourquoi : … — coût : … — risque : … — répondre OUI / NON / MODIFIER
## Prochaines priorités
```
