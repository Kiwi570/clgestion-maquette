/* Forfaits : « dès CHF 139.– » en très grand (chiffres qui roulent), trouveur en trois questions, trois familles de forfaits. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, tarif, faq } from '../gabarits/composants.mjs';

export const page = { cle: 'forfaits', fichier: 'forfaits', imagePartage: 'grok/forfaits-detail-1168.webp' };

const FAMILLES = [['fiduciaire', 'fiduciaire'], ['marketing', 'marketing']];

export default (c) => {
  const F = c.donnees.forfaits;
  const T = 'forfaits.trouveur';
  const C = c.donnees.comparateur;
  const parCle = Object.fromEntries(F.fiduciaire.map((f) => [f.cle, f]));
  const startup = F.toutInclus.find((f) => f.cle === 'start-up');
  /* Données du trouveur : uniquement les vrais forfaits et le tarif horaire. */
  const tous = [...F.fiduciaire, ...F.marketing, ...F.toutInclus];
  const resume = Object.fromEntries(tous.map((f) => [f.cle, { nom: f.nom, prix: f.prix ? `${c.s('forfaits.prixDes')} ${f.prix}.–${f.mois ? ' ' + c.s('forfaits.parMois') : ''}` : (f.surDemande ? c.s('forfaits.surDemande') : c.s('forfaits.personnalisable')) }]));
  resume.heure = { nom: c.s(T + '.heureNom'), prix: c.s(T + '.heurePrix') };
  const question = (nom, titre, options, attrs = '') => html`<fieldset class="trouveur-q"${brut(attrs ? ' ' + attrs : '')}><legend>${titre}</legend><div class="puces">${options.map(([v, l]) => html`<label class="puce"><input type="radio" name="${nom}" value="${v}"><span>${l}</span></label>`)}</div></fieldset>`;
  return html`
<section class="ouv-prix" id="debut">
  <div class="conteneur ouv-prix-grille">
    <div>
      <p class="surtitre hero-sur" data-anime="gsap">${c.t('forfaits.surtitre')}</p>
      <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('forfaits.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('forfaits.titre2')}</em></span></span></h1>
      <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('forfaits.texte')}</p>
      <div class="hero-actions" data-anime="gsap"><a class="bouton" href="#trouveur" data-sans-transition data-action-principale data-survol="magnetique">${c.t('forfaits.action')}</a></div>
      <p class="hero-info statut" data-anime="gsap" data-info-cle>${c.t('forfaits.info')}</p>
    </div>
    <div class="chiffre-geant" data-effet="chiffre-geant" data-iris-centre data-prix data-o-apres data-anime="gsap">
      <p class="chiffre-des">${c.t('forfaits.prixDes')}</p>
      <p class="chiffre-rouleaux"><span class="visuellement-cache">${c.t('forfaits.prixValeur')}</span><span class="rouleaux" aria-hidden="true" data-audit-ignorer>${[...c.s('forfaits.prixValeur')].map((ch) => html`<span class="rouleau"><span class="rouleau-piste">${[...Array(20)].map((_, k) => html`<span>${(+ch - k + 20) % 10}</span>`)}</span></span>`)}</span><span class="chiffre-suite">${c.t('forfaits.prixSuite')}</span></p>
      <p class="chiffre-legende">${c.t('forfaits.prixLegende')}</p>
    </div>
  </div>
</section>

<section class="trouveur fond-lin" id="trouveur">
  <div class="conteneur trouveur-grille">
    <div>
      <p class="surtitre">${c.t(T + '.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb(T + '.titre')}</h2>
      <form class="trouveur-form" data-trouveur data-anime>
        ${question('profil', c.t(T + '.q1'), ['independant', 'creer', 'societe', 'particulier'].map((k) => [k, c.s(T + '.r1.' + k)]))}
        ${question('marketing', c.t(T + '.q2'), [['oui', c.s(T + '.r2.oui')], ['non', c.s(T + '.r2.non')]])}
        ${question('employes', c.t(T + '.q3'), [['deux', c.s(T + '.r3.deux')], ['trois', c.s(T + '.r3.trois')], ['plus', c.s(T + '.r3.plus')]], 'data-q3')}
        <div class="trouveur-resultat" data-trouveur-resultat aria-live="polite" hidden>
          <p class="trouveur-titre">${c.t(T + '.resultat')}</p>
          <ul data-trouveur-liste></ul>
          <p class="trouveur-note">${c.t(T + '.indicatif')}</p>
          <a class="bouton" href="${c.url('contact', 'rendez-vous')}" data-base="${c.url('contact')}" data-libelle="${c.libelle('contact')}" data-trouveur-lien>${c.t(T + '.choisir')}</a>
        </div>
      </form>
    </div>
    ${c.media({ nom: 'grok/forfaits-detail', alt: c.s(T + '.alt'), classe: 'trouveur-media', sizes: '(max-width: 900px) 100vw, 36vw', attrs: 'data-fx="parallaxe"' })}
  </div>
  <script type="application/json" id="forfaits-donnees">${brut(JSON.stringify(resume).replace(/</g, '\\u003c'))}</script>
</section>

<section class="comparer conteneur" id="comparer">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('forfaits.comparer.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('forfaits.comparer.titre')}</h2></div>
    <p class="tete-texte" data-anime>${c.t('forfaits.comparer.texte')}</p>
  </div>
  <div class="jauge" data-curseur-pieces data-anime>
    <label for="curseur-pieces" class="jauge-libelle">${c.t('forfaits.comparer.curseur')} <output for="curseur-pieces" class="jauge-valeur" data-valeur>150</output></label>
    <input type="range" id="curseur-pieces" min="10" max="800" step="10" value="150" aria-describedby="curseur-aide curseur-resultat">
    <p class="jauge-aide" id="curseur-aide">${c.t('forfaits.comparer.aide')}</p>
    <p class="jauge-resultat" id="curseur-resultat" aria-live="polite" data-res200="${c.s('forfaits.comparer.res200')}" data-res600="${c.s('forfaits.comparer.res600')}" data-resplus="${c.s('forfaits.comparer.resPlus')}">${c.t('forfaits.comparer.res200')}</p>
  </div>
  <div class="comparateur-cadre" tabindex="0" role="region" aria-label="${c.s('forfaits.comparer.surtitre')}">
    <table class="comparateur" data-anime>
      <thead><tr><th scope="col">${c.t('forfaits.comparer.colonne')}</th>${C.colonnes.map((k, i) => html`<th scope="col" data-col="${i}"><span class="comparateur-nom">${parCle[k].nom}</span><span class="comparateur-prix" data-prix>${c.t('forfaits.prixDes')} <strong>${parCle[k].prix}</strong>.– ${c.t('forfaits.parMois')}</span></th>`)}</tr></thead>
      <tbody>${C.lignes.map((l) => html`<tr><th scope="row">${l.libelle}</th>${l.valeurs.map((v, i) => html`<td data-col="${i}">${v}</td>`)}</tr>`)}</tbody>
      <tfoot><tr><td></td>${C.colonnes.map((k, i) => html`<td data-col="${i}"><a class="bouton bouton--contour" href="${c.url('contact', 'rendez-vous', 'forfait=' + k)}" data-libelle="${c.libelle('contact')}">${c.t('forfaits.demander')}</a></td>`)}</tr></tfoot>
    </table>
  </div>
  <p class="comparateur-note">${c.t('forfaits.comparer.note')}</p>
</section>

<section class="startup fond-encre" id="tout-inclus">
  <div class="conteneur startup-grille">
    <div>
      <p class="surtitre">${c.t('forfaits.startup.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('forfaits.startup.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('forfaits.startup.texte')}</p>
      <p class="prix prix--startup" data-prix data-anime><span class="prix-des">${c.t('forfaits.prixDes')}</span> <strong class="prix-valeur">${startup.prix}</strong><span class="prix-suite">.– ${c.t('forfaits.parMois')}</span></p>
      <p data-anime><a class="bouton" href="${c.url('contact', 'rendez-vous', 'forfait=start-up')}" data-libelle="${c.libelle('contact')}" data-survol="magnetique">${c.t('forfaits.demander')}</a></p>
    </div>
    <ul class="startup-inclus" data-anime="cascade">${startup.inclus.map((x) => html`<li>${x}</li>`)}</ul>
  </div>
</section>

<section class="familles conteneur" id="tous">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('pages.forfaits.nav')}</p>
    <h2 data-anime="lignes">${c.t('forfaits.onglets.titre')}</h2></div>
    <div class="familles-onglets" role="tablist" aria-label="${c.s('forfaits.onglets.region')}" data-familles data-anime>
      ${FAMILLES.map(([k, id], i) => html`<button type="button" role="tab" id="onglet-${id}" aria-controls="${id}" aria-selected="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}" data-famille="${id}">${c.t('forfaits.onglets.' + k)}</button>`)}
    </div>
  </div>
  ${FAMILLES.map(([k, id]) => html`<div class="famille" id="${id}" role="tabpanel" aria-labelledby="onglet-${id}" tabindex="0">
    <h3 class="famille-titre">${c.t('forfaits.onglets.' + k)}</h3>
    <ul class="tarifs-grille" data-anime="cascade">${F[k].map((f) => tarif(c, f))}</ul>
  </div>`)}
</section>

<section class="questions conteneur" id="questions">
  <div class="tete-section">
    <p class="surtitre">${c.t('forfaits.faq.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('forfaits.faq.titre')}</h2>
  </div>
  ${faq(c, c.donnees.faq.forfaits)}
</section>

${appel(c)}
`;
};
