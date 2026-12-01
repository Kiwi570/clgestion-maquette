# Rapport d’audit

Projet : `clgestion-maquette` · 01/12/2026 19:29:24 · 20 min · 8 page(s) · audit standard

## Résumé

- Statut : **31 échec(s)**
- Passe : `20261201-180915-standard` · version ?v=2
- Échecs : **31**
- À regarder : **61**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (88), balayage (7), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (8), liens et boutons (8), liens profonds (16), liens vers la page en cours (7), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (11), souris immobile (5), vitesse (7), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 7 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /contact, / |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — article#dossier-statuts > div.dossier-texte > h3 « Création de société » — avec article#dossier-statuts > span.tampon.tampon--classe « CLASSÉ » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/particuliers` — div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--ch:nth-of-type(1) > figure.media.frontiere-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--ch:nth-of-type(1) > span.frontiere-nom « En Suisse » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/particuliers` — div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--fr:nth-of-type(2) > figure.media.frontiere-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--fr:nth-of-type(2) > span.frontiere-nom « En France » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/particuliers` — div.conteneur.ouv-frontiere-tete:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) > span.hero-ligne « de la frontière. » — avec section#debut > div.conteneur.ouv-frontiere-tete:nth-of-type(1) > div.ouv-frontiere-cote > p.hero-intro.masque-ecran-bas:nth-of-type(1) « En Suisse comme en France : déclaration, impôt à l » _(768×1024 normal)_

### zone tactile sous 44 px (26)

- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(1) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Indépendant dès CHF 139.– » — 184 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(1) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(1) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(3) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(2) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Indépendant dès CHF 139.– » — 184 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(2) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(2) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(3) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(3) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(3) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(4) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(4) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(5) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Indépendant dès CHF 139.– » — 184 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(5) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(5) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(3) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(6) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Création dès CHF 300.– » — 161 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(6) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(7) > div > p.registre-inclus:nth-of-type(2) > a « Domiciliation dès CHF 100.– » — 190 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(9) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(1) « Lancement dès CHF 289.– » — 174 × 32 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/fiduciaire` — li.registre-ligne:nth-of-type(9) > div > p.registre-inclus:nth-of-type(2) > a:nth-of-type(2) « Accompagnement dès CHF 409.– » — 225 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(1) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Buondì → » — 141 × 32 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(3) > p.prestation-exemple:nth-of-type(2) > a « Exemple : FELTRAG → » — 157 × 32 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(4) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Marché à la Ferme → » — 223 × 32 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(5) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Centre de Thérapie de la Main → » — 309 × 32 px _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste > li:nth-of-type(1) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Buondì → » — 141 × 32 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste > li:nth-of-type(3) > p.prestation-exemple:nth-of-type(2) > a « Exemple : FELTRAG → » — 157 × 32 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste > li:nth-of-type(4) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Marché à la Ferme → » — 223 × 32 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/marketing` — ol.prestations-liste > li:nth-of-type(5) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Centre de Thérapie de la Main → » — 309 × 32 px _(390×844 sansJs)_

### image non chargée (1)

- **image non chargée** — `/marketing` — dialog.visionneuse > div.visionneuse-cadre > figure.visionneuse-figure > img — http://127.0.0.1:43833/marketing _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/contact` — 358 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (24)

- **section sans visuel** — `/` — section#en-bref « EN QUELQUES LIGNES Le compte est bon. Une fiduciai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#forfaits « NOS FORFAITS CLÉS Des prix clairs, dès le départ.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#methode « COMMENT ÇA SE PASSE Quatre étapes, puis on s'occup » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#avis « ILS NOUS FONT CONFIANCE Ce qu'en disent nos client » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#valeurs « NOS VALEURS Quatre mots, tenus. 01 Excellence 02 I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#partenaires « NOS PARTENAIRES Bien entourés. Des partenaires cho » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/a-propos` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#rendez-vous « VOTRE DEMANDE Trois étapes, deux minutes. 1 2 3 ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/contact` — section#rendez-vous « VOTRE DEMANDE Trois étapes, deux minutes. Tout est » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/contact` — section#rendez-vous « VOTRE DEMANDE Trois étapes, deux minutes. Vous ête » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/fiduciaire` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/forfaits` — section#comparer « CÔTE À CÔTE Trois forfaits, une ligne à lire. Les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#tout-inclus « TOUT INCLUS Start-up : tout en un seul forfait. Cr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#tous « FORFAITS Tous les forfaits Fiduciaire Marketing Fi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#questions « QUESTIONS FRÉQUENTES Avant de choisir. Le premier  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/marketing` — section#tarifs « FORFAITS MARKETING Combien ça coûte ? Prix de dépa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/marketing` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#suisse « EN SUISSE Vos impôts, sans les soucis. Déclaration » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#questions « QUESTIONS FRÉQUENTES Ce qu'on nous demande souvent » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (23)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-visuel:nth-of-type(2) > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — span.piece:nth-of-type(3) > span.piece-deco > span.feuille > span.piece-titre « FICHE DE SALAIRE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — span.piece.piece--dessus:nth-of-type(5) > span.piece-deco > span.feuille > span.piece-titre:nth-of-type(1) « BILAN ANNUEL » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-facture > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-salaire > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-tva > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-impots > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-statuts > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-france > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article#dossier-logo > figure.media.dossier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#vision > figure.media.vision-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#rendez-vous > div.conteneur.fpe__cadre > div.fpe__tete:nth-of-type(1) > p.fpe__note:nth-of-type(3) « Avenue de Frontenex 8, 1207 Genève » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 3 · VOTRE SITUATION » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur.partie-grille > div.partie-tete > figure.media.partie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur > div.conseil-grille:nth-of-type(2) > figure.media.conseil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/forfaits` — section#trouveur > div.conteneur.trouveur-grille > figure.media.trouveur-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/marketing` — section#prestations > div.prestations-grille:nth-of-type(2) > figure.media.prestations-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/particuliers` — div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--ch:nth-of-type(1) > figure.media.frontiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/particuliers` — div.frontiere:nth-of-type(2) > a.frontiere-cote.frontiere-cote--fr:nth-of-type(2) > figure.media.frontiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/particuliers` — div.conteneur > div.france-grille:nth-of-type(2) > figure.media.france-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (5)

- **typographie française** — `/forfaits` — p#curseur-resultat « Jusqu'à 200 pièces : Indépendant ou Lancement suff » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(1) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Buondì → » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(3) > p.prestation-exemple:nth-of-type(2) > a « Exemple : FELTRAG → » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(4) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Marché à la Ferme → » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/marketing` — ol.prestations-liste.fx-fini > li:nth-of-type(5) > p.prestation-exemple:nth-of-type(2) > a « Exemple : Centre de Thérapie de la Main → » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/fiduciaire` — à 127 ms (différence 23 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/marketing` — adresse non mise à jour ( au lieu de #creation-3)

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — div.temoignages — avis : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/particuliers` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /contact, /fiduciaire, /forfaits, /particuliers.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2702 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2708 ms depuis le premier octet
- Ouverture /fiduciaire (1366×768) : 2608 ms depuis le premier octet
- film de l'ouverture /fiduciaire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /forfaits (1366×768) : 2900 ms depuis le premier octet
- Ouverture /particuliers (1366×768) : 2705 ms depuis le premier octet
- Ouverture / (390×844) : 2741 ms depuis le premier octet
- Ouverture /contact (390×844) : 2705 ms depuis le premier octet
- Ouverture /fiduciaire (390×844) : 2619 ms depuis le premier octet
- film de l'ouverture /fiduciaire 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /forfaits (390×844) : 2902 ms depuis le premier octet
- film de l'ouverture /forfaits 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /particuliers (390×844) : 2692 ms depuis le premier octet
- Bords de l’écran : 341 images d’intro, 10 de voile et 164 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /fiduciaire : aucune section épinglée ou plein écran.
- Tient dans l'écran /forfaits : aucune section épinglée ou plein écran.
- Tient dans l'écran /marketing : aucune section épinglée ou plein écran.
- Tient dans l'écran /particuliers : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 370, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 183, tâche la plus longue 0 ms
- Fluidité /fiduciaire 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /forfaits 1366×768 (molette) : 0 % d'images lentes sur 353, tâche la plus longue 0 ms
- Fluidité /particuliers 1366×768 (molette) : 0 % d'images lentes sur 244, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1443, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /fiduciaire 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /forfaits 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /particuliers 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /a-propos : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /fiduciaire : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /forfaits : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /marketing : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /particuliers : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/fiduciaire,/marketing,/particuliers --seulement=fichiers,mesures
```
