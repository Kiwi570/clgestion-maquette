/* Fiduciaire & conseil : photo plein cadre, titre à gauche ; onglets collants vers les quatre publics. */
import { html } from '../../outils/gabarit.mjs';
import { appel } from '../gabarits/composants.mjs';

export const page = { cle: 'fiduciaire', fichier: 'fiduciaire', imagePartage: 'grok/fiduciaire-ouverture-1280.webp' };

const registre = (liste, debut = 1) => html`<ol class="registre" data-anime="cascade">${liste.map((s, i) => html`<li class="registre-ligne"><span class="registre-num">${String(i + debut).padStart(2, '0')}</span><div><h3>${s.titre}</h3><p>${s.texte}</p></div></li>`)}</ol>`;

export default (c) => {
  const S = c.donnees.services;
  return html`
<section class="ouv-plein" id="debut">
  ${c.media({ nom: 'grok/fiduciaire-ouverture', alt: c.s('fiduciaire.alt'), cadrage: '60% 50%', cadrageMobile: '50% 60%', priorite: true, classe: 'ouv-plein-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="7"' })}
  <div class="ouv-plein-texte conteneur">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('fiduciaire.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('fiduciaire.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('fiduciaire.titre2')}</em></span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('fiduciaire.texte')}</p>
    <div class="hero-actions" data-anime="gsap"><a class="bouton" href="${c.url('contact', 'rendez-vous')}" data-libelle="${c.libelle('contact')}" data-action-principale data-survol="magnetique">${c.t('fiduciaire.action')}</a></div>
    <p class="hero-info statut" data-anime="gsap" data-info-cle>${c.t('fiduciaire.info')}</p>
    <span class="sceau" data-iris-centre="disque" aria-hidden="true"><img src="/assets/images/marque-clair.png" alt="" width="400" height="240"></span>
  </div>
</section>

<nav class="onglets" data-onglets aria-label="${c.s('fiduciaire.onglets')}">
  <div class="onglets-rangee">
    <a href="#entreprises" data-sans-transition>${c.t('fiduciaire.entreprises.surtitre')}</a>
    <a href="#particuliers" data-sans-transition>${c.t('fiduciaire.particuliers.surtitre')}</a>
    <a href="#france" data-sans-transition>${c.t('fiduciaire.france.surtitre')}</a>
    <a href="#conseil" data-sans-transition>${c.t('fiduciaire.conseil.surtitre')}</a>
    <span class="onglets-marque" data-effet="onglets" aria-hidden="true"></span>
  </div>
</nav>

<section class="partie" id="entreprises">
  <div class="conteneur partie-grille">
    <div class="partie-tete">
      <p class="surtitre">${c.t('fiduciaire.entreprises.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('fiduciaire.entreprises.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('fiduciaire.entreprises.texte')}</p>
      ${c.media({ nom: 'grok/fiduciaire-entreprises', alt: c.s('fiduciaire.altEntreprises'), classe: 'partie-media', sizes: '(max-width: 900px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
      <p class="partie-note">${c.t('fiduciaire.outils')}</p>
      <p><a class="lien-fleche" href="${c.url('forfaits', 'fiduciaire')}" data-libelle="${c.libelle('forfaits')}">${c.t('fiduciaire.entreprises.forfait')} <span aria-hidden="true">→</span></a></p>
    </div>
    ${registre(S.entreprises)}
  </div>
</section>

<section class="partie fond-lin" id="particuliers">
  <div class="conteneur partie-grille partie-grille--inverse">
    <div class="partie-tete">
      <p class="surtitre">${c.t('fiduciaire.particuliers.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('fiduciaire.particuliers.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('fiduciaire.particuliers.texte')}</p>
      ${c.media({ nom: 'grok/fiduciaire-particuliers', alt: c.s('fiduciaire.altParticuliers'), classe: 'partie-media', sizes: '(max-width: 900px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
    </div>
    ${registre(S.particuliers)}
  </div>
</section>

<section class="partie" id="france">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('fiduciaire.france.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('fiduciaire.france.titre')}</h2></div>
      <p class="tete-texte" data-anime>${c.t('fiduciaire.france.texte')}</p>
    </div>
    <div class="france-grille">
      ${c.media({ nom: 'grok/fiduciaire-france', alt: c.s('fiduciaire.altFrance'), classe: 'france-media', sizes: '(max-width: 900px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
      <ul class="france-cartes" data-anime="cascade">${S.france.map((s) => html`<li class="carte-papier"><h3>${s.titre}</h3><p>${s.texte}</p></li>`)}</ul>
    </div>
  </div>
</section>

<section class="partie fond-encre" id="conseil">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('fiduciaire.conseil.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('fiduciaire.conseil.titre')}</h2></div>
      <p class="tete-texte" data-anime>${c.t('fiduciaire.conseil.texte')}</p>
    </div>
    <div class="conseil-grille">
      ${c.media({ nom: 'grok/metier-conseil', alt: c.s('fiduciaire.altConseil'), classe: 'conseil-media', sizes: '(max-width: 900px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
      <ul class="conseil-domaines" data-anime="cascade">${S.conseil.map((d) => html`<li><h3>${d.titre}</h3><ul>${d.points.map((p) => html`<li>${p}</li>`)}</ul></li>`)}</ul>
    </div>
  </div>
</section>

${appel(c)}
`;
};
