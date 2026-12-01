/* Accueil de CL Gestion (v2) : direction « Le grand livre ».
   Ouverture : écran partagé, les pièces comptables tombent puis se rangent en pile sur la photo (effet « pile »).
   Le classeur : le visiteur classe une pièce, le dossier s'ouvre sur le service réel, le forfait et son prix. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, icone } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1168.webp' };

const PIECES = [
  { cle: 'facture', lignes: [70, 45, 80, 30], x: -4, y: 6, r: -6 },
  { cle: 'ticket', lignes: [50, 70, 40, 60, 35], x: 20, y: -4, r: 5, etroit: true },
  { cle: 'salaire', lignes: [80, 60, 75], x: -10, y: 14, r: -2 },
  { cle: 'releve', lignes: [65, 85, 50, 70], x: 8, y: 22, r: 3 },
  { cle: 'bilan', lignes: [90, 60, 75, 40], x: 2, y: 30, r: -1, dessus: true },
];

const lien = (c, page, ancre, classe, texte, attrs = '') => html`<a href="${c.url(page, ancre)}" class="${classe}" data-libelle="${c.libelle(page)}"${brut(attrs ? ' ' + attrs : '')}>${texte}</a>`;

/* Prix affiché tout de suite : plus de compteur qui part de zéro. */
const prix = (f) => html`<p class="prix" data-prix><span class="prix-des">dès CHF</span> <strong class="prix-valeur">${f.prix}</strong><span class="prix-suite">.–${f.mois ? ' / mois' : ''}</span></p>`;

export default (c) => {
  const D = c.donnees;
  const A = 'accueil.classeur';
  const cles = [...D.forfaits.fiduciaire, ...D.forfaits.marketing, ...D.forfaits.toutInclus].filter((f) => f.cle_accueil);
  const vedettes = D.creations.map((x, i) => ({ ...x, n: i + 1 })).sort((a, b) => b.beaute - a.beaute).slice(0, 8);
  return html`
<section class="hero" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('accueil.hero.titre2')}</em></span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre3')}</span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${lien(c, 'contact', 'rendez-vous', 'bouton', c.t('accueil.hero.action'), 'data-action-principale data-survol="magnetique"')}
      ${lien(c, 'forfaits', '', 'bouton bouton--contour masque-ecran-tres-bas', c.t('accueil.hero.secondaire'))}
    </div>
    <p class="statut hero-info" data-anime="gsap" data-info-cle data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.horairesTexte')}</span><span class="statut-suite"> · ${c.t('commun.reponse')}</span></p>
  </div>
  <div class="hero-visuel">
    ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '40% 50%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <a class="pile" href="#classeur" data-anime="gsap" data-iris-centre data-superpose aria-label="${c.s('accueil.hero.pileLien')}">
      ${PIECES.map((p, i) => html`<span class="piece${p.etroit ? ' piece--etroite' : ''}${p.dessus ? ' piece--dessus' : ''}" style="--x:${p.x}%;--y:${p.y}%;--r:${p.r}deg;--i:${i}"><span class="piece-deco"${brut(p.dessus ? ' data-effet="pile"' : '')}><span class="feuille" aria-hidden="true"><span class="piece-titre">${c.t('accueil.hero.pieces.' + p.cle)}</span>${p.lignes.map((l) => html`<i style="width:${l}%"></i>`)}${p.dessus ? html`<span class="piece-coche">✓</span>` : ''}</span></span></span>`)}
    </a>
  </div>
</section>

<section class="classeur fond-lin" id="classeur" data-grille="manipuler">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t(A + '.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb(A + '.titre')}</h2></div>
      <p class="tete-texte" data-anime>${c.t(A + '.texte')}</p>
    </div>
    <div class="classeur-grille" data-classeur>
      <div class="bac">
        <p class="bac-aide"><span class="aide-souris">${c.t(A + '.aideSouris')}</span><span class="aide-doigt">${c.t(A + '.aideDoigt')}</span></p>
        <ul class="bac-pieces" aria-label="${c.s(A + '.pieces')}" data-anime="cascade">
          ${D.classeur.map((x, i) => html`<li><button type="button" class="bac-piece" data-piece="${x.cle}" aria-controls="dossier-${x.cle}" aria-pressed="${i === 0 ? 'true' : 'false'}">${icone(c, x.icone, 'bac-icone')}<span>${x.piece}</span></button></li>`)}
        </ul>
      </div>
      <div class="dossier" data-dossier data-effet="classeur" aria-live="polite" aria-label="${c.s(A + '.dossier')}">
        <span class="dossier-onglet" aria-hidden="true"></span>
        ${D.classeur.map((x, i) => html`<article class="dossier-contenu" id="dossier-${x.cle}" data-contenu="${x.cle}"${brut(i === 0 ? ' data-actif' : '')}>
          ${c.media({ nom: x.image, alt: '', classe: 'dossier-media', sizes: '(max-width: 760px) 100vw, 26vw' })}
          <div class="dossier-texte">
            <p class="dossier-piece">${icone(c, x.icone, 'dossier-icone')} ${x.piece}</p>
            <h3>${x.dossier}</h3>
            <p>${x.texte}</p>
            ${x.prix
              ? html`<p class="dossier-forfait"><span>${c.t(A + '.inclus')} ${x.forfait}</span> <strong data-prix>${c.t(A + '.des')} ${x.prix}.–${x.mois ? ' / mois' : ''}</strong></p>`
              : html`<p class="dossier-forfait dossier-forfait--texte"><strong data-prix>${x.prixTexte}</strong></p>`}
            <p class="dossier-actions"><a class="lien-fleche" href="${c.url(x.page, x.ancre)}" data-libelle="${c.libelle(x.page)}">${c.t(A + '.voir')} <span aria-hidden="true">→</span></a> <a class="bouton" href="${c.url('contact', 'rendez-vous', 'besoins=' + encodeURIComponent(x.besoin))}" data-libelle="${c.libelle('contact')}">${c.t(A + '.parler')}</a></p>
          </div>
          <span class="tampon tampon--classe" aria-hidden="true" data-grille="retour">${c.t(A + '.classe')}</span>
        </article>`)}
      </div>
    </div>
  </div>
</section>

<section class="ticket-section fond-encre" id="en-bref">
  <div class="conteneur ticket-grille">
    <div class="ticket-texte">
      <p class="surtitre">${c.t('accueil.ticket.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.ticket.titre')}</h2>
      <p data-anime>${c.t('accueil.ticket.texte')}</p>
      <ul class="langues-pastilles" data-anime="cascade">${D.langues.map((l) => html`<li lang="${{ 'Français': 'fr', English: 'en', 'Español': 'es', Italiano: 'it', 'Slovenčina': 'sk', 'Čeština': 'cs' }[l]}">${l}</li>`)}</ul>
    </div>
    <div class="ticket-cadre">
      <div class="ticket" data-effet="ticket">
        <p class="ticket-entete">${c.t('accueil.ticket.entete')}</p>
        <hr class="ticket-tirets">
        <dl class="ticket-lignes">
          ${D.ticket.map((l) => html`<div class="ticket-ligne"><dt>${l.libelle}</dt><dd>${l.prefixe}<span ${brut(l.brut ? '' : `data-compteur="${l.valeur}"`)}>${l.valeur}</span>${l.suffixe}</dd></div>`)}
          <div class="ticket-ligne ticket-total"><dt>${c.t('accueil.ticket.total')}</dt><dd>${c.t('accueil.ticket.totalValeur')}</dd></div>
        </dl>
        <hr class="ticket-tirets">
        <p class="ticket-merci">${c.t('accueil.ticket.merci')}</p>
      </div>
    </div>
  </div>
</section>

<section class="forfaits-cles conteneur" id="forfaits">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('accueil.forfaits.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('accueil.forfaits.titre')}</h2></div>
    <p class="tete-texte" data-anime>${c.t('accueil.forfaits.texte')}</p>
  </div>
  <ul class="forfaits-grille" data-anime="cascade">
    ${cles.map((f, i) => html`<li class="forfait${i === 2 ? ' forfait--fonce' : ''}">
      <h3>${f.nom}</h3>
      <p class="forfait-phrase">${f.phrase}</p>
      ${prix(f)}
      <ul class="forfait-inclus">${f.inclus.slice(0, 4).map((x) => html`<li>${x}</li>`)}</ul>
      <a class="bouton${i === 2 ? '' : ' bouton--contour'}" href="${c.url('contact', 'rendez-vous', 'forfait=' + f.cle)}" data-libelle="${c.libelle('contact')}">${c.t('forfaits.demander')}</a>
    </li>`)}
  </ul>
  <p class="centre" data-anime>${lien(c, 'forfaits', '', 'lien-fleche', html`${c.t('accueil.forfaits.tous')} <span aria-hidden="true">→</span>`)}</p>
</section>

<section class="methode fond-lin" id="methode">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.methode.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.methode.titre')}</h2>
    </div>
    <div class="methode-piste">
      <svg class="methode-trait" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M0 10H1000" fill="none" stroke="#901814" stroke-width="2"/></svg>
      <ol class="methode-etapes" data-anime="cascade">
        ${D.methode.map((e, i) => html`<li class="etape${e.tampon ? ' etape--tampon' : ''}">
          <span class="etape-num">${i + 1}</span>
          <h3>${e.titre}</h3>
          <p>${e.texte}</p>
          ${e.tampon ? html`<span class="tampon" data-effet="tampon" aria-hidden="true">${c.t('accueil.methode.tampon')}</span>` : ''}
        </li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="creations" id="creations">
  <div class="conteneur tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('accueil.creations.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('accueil.creations.titre')}</h2></div>
    <div><p class="tete-texte" data-anime>${c.t('accueil.creations.texte')}</p>
    <p data-anime>${lien(c, 'marketing', 'creations', 'lien-fleche', html`${c.t('accueil.creations.lien')} <span aria-hidden="true">→</span>`)}</p></div>
  </div>
  <div class="rangee-fenetre" data-galerie role="region" aria-label="${c.s('accueil.creations.region')}" tabindex="0">
    <ul class="rangee" data-effet="rangee">
      ${vedettes.map((x) => html`<li class="creation"><a class="creation-lien" href="${c.url('marketing', 'creation-' + x.n)}" data-libelle="${c.libelle('marketing')}" aria-label="${x.titre}, ${x.type} : ${c.s('accueil.creations.agrandir')}">
        ${c.media({ nom: x.image, alt: x.alt, classe: 'creation-media', sizes: '(max-width: 760px) 78vw, 34vw' })}
        <span class="creation-legende"><strong>${x.titre}</strong> · ${x.type}</span>
      </a></li>`)}
    </ul>
  </div>
</section>

<section class="equipe-accueil fond-encre" id="equipe">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('accueil.equipe.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.equipe.titre')}</h2></div>
      <div><p class="tete-texte" data-anime>${c.t('accueil.equipe.texte')}</p>
      <p data-anime>${lien(c, 'a-propos', 'equipe', 'lien-fleche', html`${c.t('accueil.equipe.lien')} <span aria-hidden="true">→</span>`)}</p></div>
    </div>
    <ul class="equipe-grille" tabindex="0" aria-label="${c.s('commun.equipeRegion')}">
      ${D.equipe.map((p, i) => html`<li class="membre">
        ${c.media({ nom: p.image, alt: p.alt, classe: 'membre-media', cadrage: '50% 30%', sizes: '(max-width: 760px) 80vw, 28vw', attrs: `data-anime="rideau" style="--delai:${i * 0.15}s"` })}
        <h3>${p.nom}</h3>
        <p class="membre-role">${p.role}</p>
        <p class="membre-spec">${p.specialite}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="avis" id="avis">
  <div class="conteneur avis-grille-v2">
    <div class="avis-tete">
      <p class="surtitre">${c.t('accueil.avis.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.avis.titre')}</h2>
      <p class="etoiles etoiles--grandes" aria-label="${c.s('accueil.avis.etoiles')}">★★★★★</p>
    </div>
    <div class="temoignages" data-temoignages data-effet="avis" aria-roledescription="carrousel" aria-label="${c.s('commun.avisRegion')}">
      <div class="temoignages-pile">
        ${D.avis.map((a, i) => html`<figure class="temoignage" id="avis-${i + 1}"${brut(i === 0 ? ' data-actif' : '')}>
          <blockquote><p>«&nbsp;${a.texte}&nbsp;»</p></blockquote>
          <figcaption><strong>${a.auteur}</strong> · ${a.contexte}</figcaption>
        </figure>`)}
      </div>
      <div class="temoignages-commandes">
        ${D.avis.map((a, i) => html`<button type="button" class="temoignage-point" data-aller="${i}" aria-label="${c.s('accueil.avis.choisir')} ${i + 1}"${brut(i === 0 ? ' aria-current="true"' : '')}><span></span></button>`)}
        <button type="button" class="ruban-pause" data-temoignages-pause data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}">${c.t('commun.pause')}</button>
      </div>
    </div>
  </div>
  <div class="logos-ruban">
    <p class="visuellement-cache">${c.t('accueil.avis.logos')}</p>
    <div class="logos-fenetre" id="logos" data-boucle-css>
      <ul class="logos-piste" data-effet="logos">${[...D.clients, ...D.clients].map((l, i) => html`<li${brut(i >= D.clients.length ? ' aria-hidden="true"' : '')}><img src="/assets/images/logos/${l.logo}.png" alt="${i >= D.clients.length ? '' : l.nom}" loading="lazy" height="56"></li>`)}</ul>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="logos" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

${appel(c)}
`;
};
