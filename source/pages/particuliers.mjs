/* Particuliers & frontaliers : écran partagé Suisse | France, la frontière en pointillé et le badge « CH · FR » au milieu. */
import { html } from '../../outils/gabarit.mjs';
import { appel, faq } from '../gabarits/composants.mjs';

export const page = { cle: 'particuliers', fichier: 'particuliers', imagePartage: 'grok/fiduciaire-particuliers-1168.webp' };

export default (c) => {
  const S = c.donnees.services;
  const P = 'particuliers';
  return html`
<section class="ouv-frontiere" id="debut">
  <div class="conteneur ouv-frontiere-tete">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t(P + '.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t(P + '.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t(P + '.titre2')}</em></span></span><span class="ligne-masque"><span class="hero-ligne">${c.t(P + '.titre3')}</span></span></h1>
    <div class="ouv-frontiere-cote">
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t(P + '.texte')}</p>
      <div class="hero-actions" data-anime="gsap"><a class="bouton" href="${c.url('contact', 'rendez-vous', 'besoins=Imp%C3%B4ts')}" data-libelle="${c.libelle('contact')}" data-action-principale data-survol="magnetique">${c.t(P + '.action')}</a></div>
      <p class="hero-info statut" data-anime="gsap" data-info-cle>${c.t(P + '.info')}</p>
    </div>
  </div>
  <div class="frontiere" data-effet="frontiere" data-o-apres data-anime="gsap">
    <a class="frontiere-cote frontiere-cote--ch" href="#suisse">
      ${c.media({ nom: 'grok/fiduciaire-particuliers', alt: c.s(P + '.altSuisse'), classe: 'frontiere-media', priorite: true, sizes: '(max-width: 760px) 50vw, 50vw' })}
      <span class="frontiere-nom">${c.t(P + '.suisse.surtitre')}</span>
    </a>
    <a class="frontiere-cote frontiere-cote--fr" href="#france">
      ${c.media({ nom: 'grok/fiduciaire-france', alt: c.s(P + '.altFrance'), classe: 'frontiere-media', priorite: true, sizes: '(max-width: 760px) 50vw, 50vw' })}
      <span class="frontiere-nom">${c.t(P + '.france.surtitre')}</span>
    </a>
    <svg class="frontiere-ligne" viewBox="0 0 10 400" preserveAspectRatio="none" aria-hidden="true"><path d="M5 0V400" fill="none" stroke="#F5F1EA" stroke-width="3" stroke-dasharray="10 9"/></svg>
    <span class="frontiere-badge" data-iris-centre="disque" aria-hidden="true">${c.t(P + '.badge')}</span>
  </div>
</section>

<section class="partie" id="suisse">
  <div class="conteneur partie-grille">
    <div class="partie-tete">
      <p class="surtitre">${c.t(P + '.suisse.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb(P + '.suisse.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t(P + '.suisse.texte')}</p>
    </div>
    <ol class="registre" data-anime="cascade">${S.particuliers.map((s, i) => html`<li class="registre-ligne"><span class="registre-num">${String(i + 1).padStart(2, '0')}</span><div><h3>${s.titre}</h3><p>${s.texte}</p></div></li>`)}</ol>
  </div>
</section>

<section class="partie fond-lin" id="france">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t(P + '.france.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb(P + '.france.titre')}</h2></div>
      <p class="tete-texte" data-anime>${c.t(P + '.france.texte')}</p>
    </div>
    <div class="france-grille">
      ${c.media({ nom: 'grok/fiduciaire-france', alt: c.s(P + '.altFrance'), classe: 'france-media', sizes: '(max-width: 900px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
      <ul class="france-cartes" data-anime="cascade">${S.france.map((s) => html`<li class="carte-papier"><h3>${s.titre}</h3><p>${s.texte}</p></li>`)}</ul>
    </div>
  </div>
</section>

<section class="questions conteneur" id="questions">
  <div class="tete-section">
    <p class="surtitre">${c.t(P + '.faq.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb(P + '.faq.titre')}</h2>
  </div>
  ${faq(c, c.donnees.faq.particuliers)}
</section>

${appel(c)}
`;
};
