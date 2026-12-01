# Rapport d’audit

Projet : `clgestion-maquette` · 01/12/2026 17:30:46 · 17 min · 7 page(s) · audit standard

## Résumé

- Statut : **586 échec(s)**
- Passe : `20261201-161357-standard` · version ?v=1
- Échecs : **586**
- À regarder : **42**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (77), balayage (6), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (8), souris immobile (4), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### premier écran : information clé hors de l’écran (5)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.statut.hero-info:nth-of-type(3) « Joignable maintenant · réponse sous 24 h » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.statut.hero-info:nth-of-type(3) « Lundi au vendredi, 9 h – 17 h 30 · réponse sous 24 » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > div > p.statut.hero-info:nth-of-type(3) « Joignable maintenant · réponse sous 24 h » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > div > p.statut.hero-info:nth-of-type(3) « Lundi au vendredi, 9 h – 17 h 30 · réponse sous 24 » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fiduciaire` — section#debut > div.ouv-plein-texte.conteneur > p.hero-info.statut:nth-of-type(3) « Premier entretien gratuit · réponse sous 24 h » _(320×568 normal, 320×568 sansJs)_

### texte sous 12 px (5)

- **texte sous 12 px** — `/` — div.piece:nth-of-type(1) > div.piece-deco > div.feuille > span.piece-titre « FACTURE » — 11.5 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/` — div.piece.piece--etroite:nth-of-type(2) > div.piece-deco > div.feuille > span.piece-titre « TICKET » — 11.5 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/` — div.piece:nth-of-type(3) > div.piece-deco > div.feuille > span.piece-titre « FICHE DE SALAIRE » — 11.5 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/` — div.piece:nth-of-type(4) > div.piece-deco > div.feuille > span.piece-titre « RELEVÉ » — 11.5 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/` — div.piece.piece--dessus:nth-of-type(5) > div.piece-deco > div.feuille > span.piece-titre:nth-of-type(1) « BILAN ANNUEL » — 11.5 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte coupé (20)

- **texte coupé** — `/` — div.rangee-fenetre:nth-of-type(2) > ul.rangee > li.creation:nth-of-type(3) > p.creation-legende « Buondì · Papeterie et menu » — coupé par section#creations > div.rangee-fenetre:nth-of-type(2) « Vélo de fonction · Logo et enseigne FELTRAG · Logo » _(768×1024 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(1) « 1 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) « 1 0 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 3 2 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(2) « 0 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) « 1 0 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 3 2 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(3) « 9 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(1) « 3 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) « 3 2 1 0 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(2) « 2 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) « 3 2 1 0 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(3) « 1 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) > span.rouleau-piste > span:nth-of-type(1) « 9 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) « 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 3 2 1 0 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) > span.rouleau-piste > span:nth-of-type(2) « 8 » — coupé par div.chiffre-geant:nth-of-type(2) > p.chiffre-rouleaux:nth-of-type(2) > span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) « 9 8 7 6 5 4 3 2 1 0 9 8 7 6 5 4 3 2 1 0 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) > span.rouleau-piste > span:nth-of-type(3) « 7 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(5) « 7 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(768×1024 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(5) « 9 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(768×1024 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) > span.rouleau-piste > span:nth-of-type(5) « 5 » — coupé par section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » _(768×1024 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(3) « 9 » — coupé par section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » _(844×390 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(3) « 1 » — coupé par section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » _(844×390 normal)_
- **texte coupé** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(3) > span.rouleau-piste > span:nth-of-type(3) « 7 » — coupé par section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » _(844×390 normal)_
- **texte coupé** — `/marketing` — div.ruban-fenetre:nth-of-type(2) > ul.ruban-creations > li.ruban-carte:nth-of-type(2) > p.creation-legende « FELTRAG · Logo et emballage » — coupé par section#debut > div.ruban-fenetre:nth-of-type(2) « Vélo de fonction · Logo et enseigne FELTRAG · Logo » _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/marketing` — ul.ruban-creations > li.ruban-carte:nth-of-type(2) > p.creation-legende > strong « FELTRAG » — coupé par section#debut > div.ruban-fenetre:nth-of-type(2) « Vélo de fonction · Logo et enseigne FELTRAG · Logo » _(1920×1080 normal)_
- **texte coupé** — `/marketing` — ul.ruban-creations > li.ruban-carte:nth-of-type(5) > p.creation-legende > strong « Klingtee » — coupé par section#debut > div.ruban-fenetre:nth-of-type(2) « Vélo de fonction · Logo et enseigne FELTRAG · Logo » _(1366×768 sansJs)_
- **texte coupé** — `/marketing` — div.ruban-fenetre:nth-of-type(2) > ul.ruban-creations > li.ruban-carte:nth-of-type(5) > p.creation-legende « Klingtee · Logo et vitrine » — coupé par section#debut > div.ruban-fenetre:nth-of-type(2) « Vélo de fonction · Logo et enseigne FELTRAG · Logo » _(1366×768 sansJs)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/` — div.conteneur.ticket-grille > div.ticket-cadre:nth-of-type(2) > div.ticket > p.ticket-tirets:nth-of-type(2) « - - - - - - - - - - - - - - - - - - - - » — 3.06:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/` — div.conteneur.ticket-grille > div.ticket-cadre:nth-of-type(2) > div.ticket > p.ticket-tirets:nth-of-type(3) « - - - - - - - - - - - - - - - - - - - - » — 3.06:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### textes qui se chevauchent (540)

- **textes qui se chevauchent** — `/` — div.methode-piste:nth-of-type(2) > ol.methode-etapes.fx-fini > li.etape.etape--tampon:nth-of-type(3) > h3 « Nous prenons le relais » — avec div.methode-piste:nth-of-type(2) > ol.methode-etapes.fx-fini > li.etape.etape--tampon:nth-of-type(3) > span.tampon:nth-of-type(2) « PRIS EN CHARGE » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.methode-piste:nth-of-type(2) > ol.methode-etapes > li.etape.etape--tampon:nth-of-type(3) > h3 « Nous prenons le relais » — avec div.methode-piste:nth-of-type(2) > ol.methode-etapes > li.etape.etape--tampon:nth-of-type(3) > span.tampon:nth-of-type(2) « PRIS EN CHARGE » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-sur:nth-of-type(1) « FIDUCIAIRE À GENÈVE » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Vos chiffres, » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/a-propos` — section#vision > figure.media.vision-media > figcaption.mention-ia « Illustration générée » — avec section#vision > div.conteneur.vision-carte-cadre > div.vision-carte > h2 « Un unique partenaire pour tout gérer. » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/a-propos` — section#debut > div.conteneur > p.surtitre.hero-sur « À PROPOS » — avec div.conteneur > h1.hero-titre.ouv-slogan-h1 > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Votre activité, » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > div > p.surtitre.hero-sur:nth-of-type(1) « CONTACT & RENDEZ-VOUS » — avec div > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Rendez-vous » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/fiduciaire` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — avec div.conteneur > div.conseil-grille:nth-of-type(2) > figure.media.conseil-media > figcaption.mention-ia « Illustration générée » _(768×1024 normal, 390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/fiduciaire` — section#debut > div.ouv-plein-texte.conteneur > p.surtitre.hero-sur:nth-of-type(1) « FIDUCIAIRE & CONSEIL » — avec div.ouv-plein-texte.conteneur > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Votre fiduciaire, » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/forfaits` — section#debut > div.conteneur.ouv-prix-grille > div.chiffre-geant:nth-of-type(2) > p.chiffre-des:nth-of-type(1) « DÈS CHF » — avec span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(1) « 1 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/forfaits` — section#debut > div.conteneur.ouv-prix-grille > div.chiffre-geant:nth-of-type(2) > p.chiffre-des:nth-of-type(1) « DÈS CHF » — avec span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(2) > span.rouleau-piste > span:nth-of-type(1) « 3 » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(1) « 1 » — avec section#debut > div.conteneur.ouv-prix-grille > div.chiffre-geant:nth-of-type(2) > p.chiffre-legende:nth-of-type(3) « Forfait Indépendant » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansJs, +2)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(2) « 0 » — avec section#debut > div.conteneur.ouv-prix-grille > div.chiffre-geant:nth-of-type(2) > p.chiffre-legende:nth-of-type(3) « Forfait Indépendant » _(390×844 normal, 768×1024 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(3) « 9 » — avec section#trouveur > div.conteneur.trouveur-grille > div > p.surtitre « EN TROIS QUESTIONS » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(3) « 9 » — avec section#trouveur > div.conteneur.trouveur-grille > div > h2 « Quel forfait pour vous ? » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(4) « 8 » — avec section#trouveur > div.conteneur.trouveur-grille > div > h2 « Quel forfait pour vous ? » _(390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(4) « 8 » — avec div > form.trouveur-form > fieldset.trouveur-q:nth-of-type(1) > legend « Vous êtes… » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(4) « 8 » — avec fieldset.trouveur-q:nth-of-type(1) > div.puces > label.puce:nth-of-type(1) > span « Indépendant·e » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(5) « 7 » — avec fieldset.trouveur-q:nth-of-type(1) > div.puces > label.puce:nth-of-type(1) > span « Indépendant·e » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(5) « 7 » — avec fieldset.trouveur-q:nth-of-type(1) > div.puces > label.puce:nth-of-type(3) > span « Sàrl ou SA existante » _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(5) « 7 » — avec div > form.trouveur-form > fieldset.trouveur-q:nth-of-type(2) > legend « Besoin d'un logo, de cartes et d'un site ? » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(6) « 6 » — avec div > form.trouveur-form > fieldset.trouveur-q:nth-of-type(2) > legend « Besoin d'un logo, de cartes et d'un site ? » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(6) « 6 » — avec fieldset.trouveur-q:nth-of-type(2) > div.puces > label.puce:nth-of-type(1) > span « Oui » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(6) « 6 » — avec div > form.trouveur-form > fieldset.trouveur-q:nth-of-type(3) > legend « Combien d'employés à payer ? » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(7) « 5 » — avec div > form.trouveur-form > fieldset.trouveur-q:nth-of-type(3) > legend « Combien d'employés à payer ? » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(7) « 5 » — avec fieldset.trouveur-q:nth-of-type(3) > div.puces > label.puce:nth-of-type(1) > span « Aucun à deux » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(11) « 1 » — avec section#tous > div.tete-section.tete-section--ligne:nth-of-type(1) > div:nth-of-type(1) > p.surtitre « FORFAITS » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(11) « 1 » — avec section#tous > div.tete-section.tete-section--ligne:nth-of-type(1) > div:nth-of-type(1) > h2 « Tous les forfaits » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(12) « 0 » — avec section#tous > div.tete-section.tete-section--ligne:nth-of-type(1) > div:nth-of-type(1) > h2 « Tous les forfaits » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(12) « 0 » — avec button#onglet-fiduciaire « Fiduciaire » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(13) « 9 » — avec li#forfait-independant > h3 « Indépendant » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(13) « 9 » — avec li#forfait-independant > p.tarif-phrase:nth-of-type(1) « Solution complète pour votre activité d'indépendan » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(14) « 8 » — avec li#forfait-independant > p.tarif-phrase:nth-of-type(1) « Solution complète pour votre activité d'indépendan » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(14) « 8 » — avec li#forfait-independant > p.prix:nth-of-type(2) > span.prix-des:nth-of-type(1) « dès CHF » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(15) « 7 » — avec li#forfait-independant > p.prix:nth-of-type(2) > span.prix-des:nth-of-type(1) « dès CHF » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(15) « 7 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(1) « Création de l'activité indépendante : permis de tr » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(16) « 6 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(1) « Création de l'activité indépendante : permis de tr » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(16) « 6 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(2) « Gestion administrative & RH (3 heures incluses) » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(16) « 6 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(3) « Saisie des pièces comptables (jusqu'à 200 par anné » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(17) « 5 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(3) « Saisie des pièces comptables (jusqu'à 200 par anné » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/forfaits` — span.rouleaux:nth-of-type(1) > span.rouleau:nth-of-type(1) > span.rouleau-piste > span:nth-of-type(17) « 5 » — avec li#forfait-independant > ul.forfait-inclus > li:nth-of-type(4) « États financiers annuels » _(390×844 normal, 390×844 sansWebgl)_
- … et 500 autres (rapport.json)

### élément recouvert (1)

- **élément recouvert** — `/` — div.methode-piste:nth-of-type(2) > ol.methode-etapes.fx-fini > li.etape.etape--tampon:nth-of-type(3) > h3 « Nous prenons le relais » — par div.methode-piste:nth-of-type(2) > ol.methode-etapes.fx-fini > li.etape.etape--tampon:nth-of-type(3) > span.tampon:nth-of-type(2) « PRIS EN CHARGE » _(768×1024 normal, 390×844 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .ticket-tirets[aria-hidden="true"]:nth-child(2) ; .ticket-tirets[aria-hidden="true"]:nth-child(4) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/` — .equipe-grille ; .avis-grille — Scrollable region must have keyboard access _(390×844 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/a-propos` — li.membre:nth-of-type(1) > figure.media.membre-media > picture > img « Laurent Corrado, directeur général de CL Gestion » — equipe-laurent (4/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/a-propos` — li.membre:nth-of-type(2) > figure.media.membre-media > picture > img « Katarina Ulas, comptable spécialiste en fiscalité  » — equipe-katarina (4/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/a-propos` — li.membre:nth-of-type(3) > figure.media.membre-media > picture > img « Bastien Sumi, responsable marketing et communicati » — equipe-bastien (4/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/a-propos` — page large de 336 px — largeurs : 320 px _(balayage 320–1920 normal)_

### clavier (1)

- **clavier** — `/fiduciaire` — a « Forfaits entreprises → » — le focus arrive sur un élément caché _(1366×768)_

### lien profond (6)

- **lien profond** — `/marketing → /contact#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_
- **lien profond** — `/forfaits → /contact?forfait=independant#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_
- **lien profond** — `/marketing → /contact?forfait=branding-web#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_
- **lien profond** — `/forfaits → /contact?forfait=start-up#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_
- **lien profond** — `/forfaits → /contact?forfait=lancement#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_
- **lien profond** — `/forfaits → /contact?forfait=accompagnement#rendez-vous` — section cachée sous l'en-tête (140 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/formulaire-par-etapes.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/contact` — 358 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (16)

- **section sans visuel** — `/` — section#en-bref « EN QUELQUES LIGNES Le compte est bon. Une fiduciai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#forfaits « NOS FORFAITS CLÉS Des prix clairs, dès le départ.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#methode « COMMENT ÇA SE PASSE Quatre étapes, puis on s'occup » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#avis « ILS NOUS FONT CONFIANCE Ce qu'en disent nos client » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#valeurs « NOS VALEURS Quatre mots, tenus. 01 Excellence 02 I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#partenaires « NOS PARTENAIRES Bien entourés. Des partenaires cho » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/a-propos` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#rendez-vous « VOTRE DEMANDE Trois étapes, deux minutes. Tout est » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fiduciaire` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Fiduciaire, marketin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/forfaits` — section#tous « FORFAITS Tous les forfaits Fiduciaire Marketing To » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/forfaits` — section#debut « FORFAITS Des forfaits clairs. Trouver mon forfait  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/marketing` — section#tarifs « FORFAITS MARKETING Combien ça coûte ? Prix de dépa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/marketing` — section#rendez-vous-gratuit « PREMIER ENTRETIEN GRATUIT Parlons de votre activit » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (15)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-visuel:nth-of-type(2) > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(1) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(2) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > article.metier:nth-of-type(3) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#vision > figure.media.vision-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.ouv-contact-grille > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#rendez-vous > div.conteneur.fpe__cadre > div.fpe__tete:nth-of-type(1) > p.fpe__note:nth-of-type(3) « Avenue de Frontenex 8, 1207 Genève » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 3 · VOTRE SITUATION » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur.partie-grille > div.partie-tete > figure.media.partie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur > div.france-grille:nth-of-type(2) > figure.media.france-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fiduciaire` — div.conteneur > div.conseil-grille:nth-of-type(2) > figure.media.conseil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/forfaits` — section#trouveur > div.conteneur.trouveur-grille > figure.media.trouveur-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/marketing` — section#prestations > div.prestations-grille:nth-of-type(2) > figure.media.prestations-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/marketing` — li#creation-11 > figure.media.mosaique-media > picture > img « Carte de rendez-vous du Centre de Thérapie de la M » — creation-ctm (3/5, 49 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/fiduciaire` — à 100 ms (différence 23 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal)_
- **effet qui ne bouge pas au défilement** — `/` — ul.rangee — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 33 min de travail pour 115 min de budget, 9 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /fiduciaire, /forfaits.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2700 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2679 ms depuis le premier octet
- Ouverture /fiduciaire (1366×768) : 2629 ms depuis le premier octet
- Ouverture /forfaits (1366×768) : 2905 ms depuis le premier octet
- Ouverture / (390×844) : 2718 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2697 ms depuis le premier octet
- Ouverture /fiduciaire (390×844) : 2630 ms depuis le premier octet
- film de l'ouverture /fiduciaire 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /forfaits (390×844) : 2897 ms depuis le premier octet
- Bords de l’écran : 314 images d’intro, 7 de voile et 122 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /fiduciaire : aucune section épinglée ou plein écran.
- Tient dans l'écran /forfaits : aucune section épinglée ou plein écran.
- Tient dans l'écran /marketing : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 441, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 171, tâche la plus longue 0 ms
- Fluidité /fiduciaire 1366×768 (molette) : 0 % d'images lentes sur 333, tâche la plus longue 0 ms
- Fluidité /forfaits 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1421, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /fiduciaire 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /forfaits 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Vitesse / : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /a-propos : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /fiduciaire : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /forfaits : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /marketing : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
