# Rapport d’audit

Projet : `clgestion-maquette` · 01/12/2026 18:11:09 · 4 min · 7 page(s) · audit standard (étapes : fichiers, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261201-170724-standard-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161357-standard | standard | toutes | toutes | 586 | 42 | 1 | échecs |
| 20261201-163521-complet-partiel | complet | toutes | mesures, ecran | 13 | 34 | 0 | échecs |
| 20261201-164421-complet-cible-partiel | complet | /,/404,/a-propos,/contact,/forfaits | fichiers, mesures | 0 | 26 | 0 | complet |
| 20261201-164945-standard | standard | toutes | toutes | 2 | 42 | 1 | échecs |
| **20261201-170724-standard-partiel** (celle-ci) | standard | toutes | fichiers, parcours | 0 | 2 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/fiduciaire` — écran différent à la même position après rechargement (8.7 %), voir comparaisons/rechargement-fiduciaire-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 33 min de travail pour 115 min de budget, 9 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /fiduciaire, /forfaits.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
