# Rapport d’audit

Projet : `clgestion-maquette` · 01/12/2026 17:42:29 · 7 min · 7 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **13 échec(s)**
- Passe : `20261201-163521-complet-partiel` · version ?v=1
- Échecs : **13**
- À regarder : **34**
- Non lancé : **0**
- Contrôles passés : mesures (273), balayage (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161357-standard | standard | toutes | toutes | 586 | 42 | 1 | échecs |
| **20261201-163521-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 13 | 34 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (6)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.statut.hero-info:nth-of-type(3) « Joignable demain dès 9 h · réponse sous 24 h » _(1000×560 normal, 1000×560 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.statut.hero-info:nth-of-type(3) « Lundi au vendredi, 9 h – 17 h 30 · réponse sous 24 » _(844×390 sansJs, 1000×560 sansJs, 1280×720 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.hero-info:nth-of-type(3) « +41 22 303 11 31 · info@clgestion.ch » _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/a-propos` — div.conteneur > div.ouv-slogan-bas > div > p.hero-info.statut:nth-of-type(2) « Fondée en 2023 · Avenue de Frontenex 8 » _(844×390 sansJs, 1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > div > p.statut.hero-info:nth-of-type(3) « Lundi au vendredi, 9 h – 17 h 30 · réponse sous 24 » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/forfaits` — section#debut > div.conteneur.ouv-prix-grille > div:nth-of-type(1) > p.hero-info.statut:nth-of-type(3) « Premier entretien gratuit · CHF 140.– de l'heure h » _(1000×560 sansJs)_

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/` — ul.forfaits-grille.fx-fini > li.forfait:nth-of-type(1) > p.prix:nth-of-type(2) > strong.prix-valeur « 139 » — avec ul.forfaits-grille.fx-fini > li.forfait:nth-of-type(1) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 normal, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.forfaits-grille.fx-fini > li.forfait:nth-of-type(2) > p.prix:nth-of-type(2) > strong.prix-valeur « 179 » — avec ul.forfaits-grille.fx-fini > li.forfait:nth-of-type(2) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 normal, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.forfaits-grille.fx-fini > li.forfait.forfait--fonce:nth-of-type(3) > p.prix:nth-of-type(2) > strong.prix-valeur « 590 » — avec ul.forfaits-grille.fx-fini > li.forfait.forfait--fonce:nth-of-type(3) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 normal, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.forfaits-grille > li.forfait:nth-of-type(1) > p.prix:nth-of-type(2) > strong.prix-valeur « 139 » — avec ul.forfaits-grille > li.forfait:nth-of-type(1) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 sansJs)_
- **textes qui se chevauchent** — `/` — ul.forfaits-grille > li.forfait:nth-of-type(2) > p.prix:nth-of-type(2) > strong.prix-valeur « 179 » — avec ul.forfaits-grille > li.forfait:nth-of-type(2) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 sansJs)_
- **textes qui se chevauchent** — `/` — ul.forfaits-grille > li.forfait.forfait--fonce:nth-of-type(3) > p.prix:nth-of-type(2) > strong.prix-valeur « 590 » — avec ul.forfaits-grille > li.forfait.forfait--fonce:nth-of-type(3) > p.prix:nth-of-type(2) > span.prix-suite:nth-of-type(2) « .– / mois » _(1000×560 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > a.bouton:nth-of-type(1) « Prendre rendez-vous gratuit » _(1000×560 sansJs)_

## À regarder

### section sans visuel (16)

- **section sans visuel** — `/` — section#en-bref « EN QUELQUES LIGNES Le compte est bon. Une fiduciai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#forfaits « NOS FORFAITS CLÉS Des prix clairs, dès le départ.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#methode « COMMENT ÇA SE PASSE Quatre étapes, puis on s'occup » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#avis « ILS NOUS FONT CONFIANCE Ce qu'en disent nos client » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/a-propos` — section#valeurs « NOS VALEURS Quatre mots, tenus. 01 Excellence 02 I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/a-propos` — section#partenaires « NOS PARTENAIRES Bien entourés. Des partenaires cho » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 320×568 sansJs, +9)_
- **section sans visuel** — `/a-propos` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#rendez-vous « VOTRE DEMANDE Trois étapes, deux minutes. Tout est » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/fiduciaire` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 844×390 normal, 320×568 sansJs, 375×667 sansJs, 320×568 sansWebgl, +3)_
- **section sans visuel** — `/forfaits` — section#tous « FORFAITS Tous les forfaits Fiduciaire Marketing To » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/forfaits` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_
- **section sans visuel** — `/marketing` — section#tarifs « FORFAITS MARKETING Combien ça coûte ? Prix de dépa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/marketing` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-visuel:nth-of-type(2) > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.piece:nth-of-type(3) > div.piece-deco > div.feuille > span.piece-titre « FICHE DE SALAIRE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.piece.piece--dessus:nth-of-type(5) > div.piece-deco > div.feuille > span.piece-titre:nth-of-type(1) « BILAN ANNUEL » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(1) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(2) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(3) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#vision > figure.media.vision-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#rendez-vous > div.conteneur.fpe__cadre > div.fpe__tete:nth-of-type(1) > p.fpe__note:nth-of-type(3) « Avenue de Frontenex 8, 1207 Genève » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 3 · VOTRE SITUATION » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +8)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur.partie-grille > div.partie-tete > figure.media.partie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur > div.france-grille:nth-of-type(2) > figure.media.france-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur > div.conseil-grille:nth-of-type(2) > figure.media.conseil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/forfaits` — section#trouveur > div.conteneur.trouveur-grille > figure.media.trouveur-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/marketing` — section#prestations > div.prestations-grille:nth-of-type(2) > figure.media.prestations-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/marketing` — li#creation-11 > figure.media.mosaique-media > picture > img « Carte de rendez-vous du Centre de Thérapie de la M » — creation-ctm (3/5, 49 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /fiduciaire : aucune section épinglée ou plein écran.
- Tient dans l'écran /forfaits : aucune section épinglée ou plein écran.
- Tient dans l'écran /marketing : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/a-propos,/contact,/forfaits --seulement=fichiers,mesures
```
