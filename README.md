# CL Gestion — maquette v2

Maquette de démonstration du site de **CL Gestion**, fiduciaire et marketing à Genève (site actuel : www.clgestion.ch).
Direction artistique « Le grand livre » : papier, encre et rouge brique du logo ; Bodoni Moda pour les titres, Jost pour le texte.

Adresse de la maquette : https://clgestion-maquette.vercel.app

## Pages

| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` | écran partagé, les pièces comptables tombent et se rangent en pile ; la pile mène au classeur |
| Entreprises & conseil | `/fiduciaire` | photo plein cadre, sceau du logo, onglets collants Entreprises · Conseil ; chaque service indique le forfait qui l'inclut |
| Particuliers & frontaliers | `/particuliers` | écran partagé Suisse · France, ligne de frontière pointillée et badge CH · FR ; les deux côtés s'écartent au défilement |
| Marketing | `/marketing` | très grand titre, ruban des vraies créations ; chaque création s'ouvre en grand (visionneuse) |
| Forfaits | `/forfaits` | « dès CHF 139.– » en très grand, chiffres qui roulent ; trouveur en trois questions, comparateur avec curseur de pièces, Start-up tout inclus, questions fréquentes |
| À propos | `/a-propos` | le slogan en géant au-dessus des trois portraits |
| Contact & rendez-vous | `/contact` | coordonnées et statut « joignable maintenant » (heure de Genève), demande en trois étapes (tampon « Reçu » à l'envoi), plan illustratif |
| 404 | `/404` | la chemise vide |

Pages du site actuel regroupées : Particulier en Suisse et Particulier en France (dans « Particuliers & frontaliers »), Entreprise (dans « Entreprises & conseil »), Forfaits fiduciaire / marketing / tout inclus (dans « Forfaits »), Notre vision et L'équipe (dans « À propos »). Politique de confidentialité : à fournir.

## Fiche client : informations à fournir (à compléter)

- **Mentions légales** : raison sociale exacte, forme juridique, numéro IDE (CHE-…), registre du commerce, responsable de la publication — *à compléter*.
- **Politique de confidentialité** (nLPD) — *à compléter* ; elle est citée dans le pied de page et sous le formulaire.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse du siège vérifiée le 1er décembre 2026) — *à reporter dans les mentions légales*.
- **Assurance RC professionnelle, affiliations professionnelles** (FER Genève apparaît comme partenaire) — *à compléter si le client veut les afficher*.
- **Crédits des illustrations générées** : 13 images créées par IA (Grok), marquées « Illustration générée » sur le site. Mention à garder sur le site final.
- **Logos de GIT et GeniusCount** (partenaires cités sans logo exploitable) — *à fournir*.
- **Logo d'Altia Sports Management et du Marché à la Ferme** (clients cités sur le site actuel, logos non récupérés) — *à fournir*.

## Ce qui a été retiré ou tranché faute d'information

| Sujet | Site actuel | Dans la maquette | Page |
|---|---|---|---|
| Prix Indépendant | CHF 109.– / 120 pièces (accueil, Tout inclus) et CHF 139.– / 200 pièces (Forfaits fiduciaire) | **CHF 139.– / 200 pièces** (pages Forfaits détaillées) | Accueil, Forfaits |
| Prix Branding & Web | CHF 179.– (accueil, Marketing) et CHF 239.– (Tout inclus) | **CHF 179.–** | Accueil, Marketing, Forfaits |
| Forfait Création | « / mois » en tête, montants qui paraissent ponctuels | **sans période** : dès CHF 300.– (indépendant), 800.– (Sàrl), 1'000.– (SA) | Forfaits |
| « Plus de 9 ans d'expérience » | affiché, alors que la société est fondée en 2023 | **retiré** | Accueil |
| « 100 % satisfaction client » | affiché | **retiré** (les 3 avis réels et les logos clients sont montrés) | Accueil |
| TVA sur les prix | non précisée | non précisée : à confirmer | Forfaits |
| Durée et lieu du premier entretien | non précisés | « premier entretien gratuit » seulement | Contact |
| Jours fériés et fermetures | inconnus | statut calculé sur lu–ve 9 h – 17 h 30, heure de Genève | Accueil, Contact |
| Photos de banque d'images | presque toutes les photos des services | remplacées par des illustrations générées dans la palette du site | toutes |

Autres incohérences du site actuel à signaler au client : la carte de la page Contact pointe vers Rue des Noirettes 32, Carouge (adresse affichée : Avenue de Frontenex 8) ; textes copiés d'un forfait à l'autre (Domiciliation, Campagne) ; liens Forfaits de la page Forfaits qui mènent à l'accueil ; deux portraits portent la marque ✦ d'une retouche par IA (recadrée ici).

## En attente du client (v2)

- **Réservation en ligne** : le bouton « Rendez-vous » mène au formulaire simulé ; l'adresse de l'outil de réservation réel est à fournir.
- **Photos du bureau et de l'équipe au travail** : les illustrations générées les remplacent en attendant.
- **Prix à confirmer** : voir le tableau ci-dessus (Indépendant, Branding & Web, Création, TVA).
- **Questions fréquentes** : les réponses reprennent uniquement les informations du site actuel (prix, langues, délai de réponse, entretien gratuit) ; à relire par le client.

## À la mise en ligne définitive

À retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaire de rendez-vous simulé (à brancher sur un vrai envoi ou sur l'outil de réservation), trouveur de forfait marqué « indicatif » et curseur de pièces du comparateur (à garder ou retirer selon le client), mentions « à compléter » du pied de page, plan illustratif (à remplacer par une vraie carte si souhaité).
À garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; données (forfaits, services, équipe, avis…) : `donnees/*.json`.
- Pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (standard), `--complet` pour la version finale ; rapport dans `_audit/rapport/rapport.md`.
