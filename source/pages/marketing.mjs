/* Marketing : très grand titre, puis un ruban des vraies créations qui glisse ; prestations, galerie, forfaits marketing. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, tarif } from '../gabarits/composants.mjs';

export const page = { cle: 'marketing', fichier: 'marketing', imagePartage: 'creation-velo-1168.webp' };

export default (c) => {
  const D = c.donnees;
  const ruban = [...D.creations].sort((a, b) => b.beaute - a.beaute).slice(0, 7);
  return html`
<section class="ouv-titre" id="debut">
  <div class="conteneur ouv-titre-tete">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('marketing.surtitre')}</p>
    <h1 class="hero-titre ouv-titre-h1" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('marketing.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('marketing.titre2')}</em></span></span></h1>
    <div class="ouv-titre-cote">
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('marketing.texte')}</p>
      <div class="hero-actions" data-anime="gsap"><a class="bouton" href="${c.url('contact', 'rendez-vous', 'forfait=branding-web')}" data-libelle="${c.libelle('contact')}" data-action-principale data-survol="magnetique">${c.t('marketing.action')}</a></div>
      <p class="hero-info statut" data-anime="gsap" data-info-cle data-prix>${c.t('marketing.info')}</p>
    </div>
  </div>
  <div class="ruban-fenetre" data-galerie role="region" aria-label="${c.s('marketing.ruban')}" tabindex="0" data-o-apres data-anime="gsap">
    <ul class="ruban-creations" data-effet="ruban-creations">
      ${ruban.map((x, i) => html`<li class="ruban-carte"${brut(i === 1 ? ' data-iris-centre' : '')}>${c.media({ nom: x.image, alt: x.alt, classe: 'ruban-media', priorite: i < 3, sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}<p class="creation-legende"><strong>${x.titre}</strong> · ${x.type}</p></li>`)}
    </ul>
  </div>
</section>

<section class="prestations conteneur" id="prestations">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('marketing.prestations.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('marketing.prestations.titre')}</h2></div>
    <p class="tete-texte" data-anime>${c.t('marketing.prestations.texte')}</p>
  </div>
  <div class="prestations-grille">
    ${c.media({ nom: 'grok/metier-marketing', alt: c.s('marketing.altAtelier'), classe: 'prestations-media', sizes: '(max-width: 900px) 100vw, 34vw', attrs: 'data-fx="parallaxe"' })}
    <ol class="prestations-liste" data-anime="cascade">${D.marketing.map((p, i) => html`<li><span class="registre-num">${String(i + 1).padStart(2, '0')}</span><h3>${p.titre}</h3><p>${p.texte}</p>${p.exemple ? html`<p class="prestation-exemple"><a href="#creation-${p.exemple}" data-sans-transition data-visionneuse-lien>${c.t('marketing.exemple')} : ${D.creations[p.exemple - 1].titre} <span aria-hidden="true">→</span></a></p>` : ''}</li>`)}</ol>
  </div>
</section>

<section class="galerie-creations fond-lin" id="creations">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('marketing.creations.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('marketing.creations.titre')}</h2></div>
      <p class="tete-texte" data-anime>${c.t('marketing.creations.texte')}</p>
    </div>
    <ul class="mosaique" data-galerie-visionneuse>
      ${D.creations.map((x, i) => html`<li class="mosaique-carte${i % 5 === 0 ? ' mosaique-carte--grande' : ''}" id="creation-${i + 1}"><a class="mosaique-lien" href="#creation-${i + 1}" data-sans-transition data-visionneuse="${i}" aria-label="${x.titre}, ${x.type} : ${c.s('marketing.visionneuse.agrandir')}">${c.media({ nom: x.image, alt: x.alt, classe: 'mosaique-media', sizes: '(max-width: 760px) 100vw, 33vw', attrs: `data-anime="rideau" style="--delai:${(i % 3) * 0.1}s"` })}<span class="creation-legende"><strong>${x.titre}</strong> · ${x.type}</span></a></li>`)}
    </ul>
    <dialog class="visionneuse" data-visionneuse-fenetre data-recouvrement aria-label="${c.s('marketing.creations.surtitre')}">
      <div class="visionneuse-cadre">
        <figure class="visionneuse-figure" data-visionneuse-figure><figcaption data-visionneuse-legende></figcaption></figure>
        <button type="button" class="visionneuse-bouton visionneuse-precedent" data-visionneuse-precedent aria-label="${c.s('marketing.visionneuse.precedent')}">←</button>
        <button type="button" class="visionneuse-bouton visionneuse-suivant" data-visionneuse-suivant aria-label="${c.s('marketing.visionneuse.suivant')}">→</button>
        <button type="button" class="visionneuse-fermer" data-visionneuse-fermer autofocus>${c.t('marketing.visionneuse.fermer')}</button>
        <p class="visionneuse-compte" data-visionneuse-compte aria-live="polite"></p>
      </div>
    </dialog>
  </div>
</section>

<section class="tarifs-marketing conteneur" id="tarifs">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('marketing.tarifs.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('marketing.tarifs.titre')}</h2></div>
    <div><p class="tete-texte" data-anime>${c.t('marketing.tarifs.texte')}</p>
    <p data-anime><a class="lien-fleche" href="${c.url('forfaits', 'marketing')}" data-libelle="${c.libelle('forfaits')}">${c.t('marketing.tarifs.lien')} <span aria-hidden="true">→</span></a></p></div>
  </div>
  <ul class="tarifs-grille" data-anime="cascade">${D.forfaits.marketing.map((f) => tarif(c, f, true))}</ul>
</section>

${appel(c)}
`;
};
