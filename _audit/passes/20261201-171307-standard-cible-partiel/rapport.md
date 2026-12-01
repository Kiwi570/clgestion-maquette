# Rapport d’audit

Projet : `clgestion-maquette` · 01/12/2026 18:14:06 · 1 min · 1 page(s) · audit standard ciblé sur /marketing (étapes : mesures, captures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261201-171307-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : mesures (11), balayage (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161357-standard | standard | toutes | toutes | 586 | 42 | 1 | échecs |
| 20261201-163521-complet-partiel | complet | toutes | mesures, ecran | 13 | 34 | 0 | échecs |
| 20261201-164421-complet-cible-partiel | complet | /,/404,/a-propos,/contact,/forfaits | fichiers, mesures | 0 | 26 | 0 | complet |
| 20261201-164945-standard | standard | toutes | toutes | 2 | 42 | 1 | échecs |
| 20261201-170724-standard-partiel | standard | toutes | fichiers, parcours | 0 | 2 | 0 | complet |
| 20261201-171115-standard-cible-partiel | standard | /fiduciaire | mesures, captures | 0 | 5 | 0 | complet |
| **20261201-171307-standard-cible-partiel** (celle-ci) | standard | /marketing | mesures, captures | 0 | 3 | 0 | complet |

## Échecs

Aucun.

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/marketing` — section#tarifs « FORFAITS MARKETING Combien ça coûte ? Prix de dépa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/marketing` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/marketing` — section#prestations > div.prestations-grille:nth-of-type(2) > figure.media.prestations-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /marketing.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
