/* À propos : le slogan en géant au-dessus des trois portraits ; vision, valeurs, langues, équipe, partenaires. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, icone } from '../gabarits/composants.mjs';

export const page = { cle: 'a-propos', fichier: 'a-propos', imagePartage: 'grok/apropos-vision-1280.webp' };

export default (c) => {
  const D = c.donnees;
  return html`
<section class="ouv-slogan" id="debut">
  <div class="conteneur">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('apropos.surtitre')}</p>
    <h1 class="hero-titre ouv-slogan-h1" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('apropos.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('apropos.titre2')}</em></span></span></h1>
    <div class="ouv-slogan-bas">
      <div>
        <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('apropos.texte')}</p>
        <div class="hero-actions" data-anime="gsap"><a class="bouton" href="#equipe" data-sans-transition data-action-principale>${c.t('apropos.action')}</a> <a class="bouton bouton--contour masque-ecran-tres-bas" href="${c.url('contact', 'rendez-vous')}" data-libelle="${c.libelle('contact')}">${c.t('commun.actionEntete')}</a></div>
        <p class="hero-info statut" data-anime="gsap" data-info-cle>${c.t('apropos.info')}</p>
      </div>
      <ul class="trio" data-o-apres data-anime="gsap">
        ${D.equipe.map((p, i) => html`<li class="trio-portrait"${brut(i === 1 ? ' data-iris-centre' : '')}>${c.media({ nom: p.image, alt: p.alt, cadrage: '50% 28%', priorite: true, classe: 'trio-media', sizes: '(max-width: 760px) 30vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="7"' })}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="vision" id="vision">
  ${c.media({ nom: 'grok/apropos-vision', alt: c.s('apropos.vision.alt'), classe: 'vision-media', cadrage: '70% 50%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur vision-carte-cadre">
    <div class="vision-carte" data-anime>
      <p class="surtitre">${c.t('apropos.vision.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('apropos.vision.titre')}</h2>
      <p>${c.t('apropos.vision.texte1')}</p>
      <p>${c.t('apropos.vision.texte2')}</p>
    </div>
  </div>
</section>

<section class="valeurs fond-encre" id="valeurs">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('apropos.valeurs.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('apropos.valeurs.titre')}</h2>
    </div>
    <ol class="valeurs-liste" data-anime="cascade">${D.valeurs.map((v, i) => html`<li><span class="registre-num">${String(i + 1).padStart(2, '0')}</span>${v.titre}</li>`)}</ol>
    <div class="tete-section engagements-tete">
      <p class="surtitre">${c.t('apropos.engagements.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('apropos.engagements.titre')}</h2>
    </div>
    <ul class="engagements" data-anime="cascade">${D.engagements.map((e) => html`<li>${icone(c, e.icone, 'engagement-icone')}<h3>${e.titre}</h3><p>${e.texte}</p></li>`)}</ul>
  </div>
</section>

<section class="langues" id="langues">
  <div class="conteneur tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('apropos.langues.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('apropos.langues.titre')}</h2></div>
    <p class="tete-texte" data-anime>${c.t('apropos.langues.texte')}</p>
  </div>
  <div class="langues-geantes" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${D.langues.slice(0, 3).map((l) => html`<span>${l}</span>`)}${D.langues.slice(0, 3).map((l) => html`<span>${l}</span>`)}</p>
    <p data-fx-rangee data-sens="-1">${D.langues.slice(3).map((l) => html`<span>${l}</span>`)}${D.langues.slice(3).map((l) => html`<span>${l}</span>`)}</p>
  </div>
  <p class="visuellement-cache">${c.t('apropos.langues.liste')}</p>
</section>

<section class="equipe-page fond-lin" id="equipe">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('apropos.equipe.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('apropos.equipe.titre')}</h2>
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

<section class="partenaires conteneur" id="partenaires">
  <div class="tete-section tete-section--ligne">
    <div><p class="surtitre">${c.t('apropos.partenaires.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('apropos.partenaires.titre')}</h2></div>
    <p class="tete-texte" data-anime>${c.t('apropos.partenaires.texte')}</p>
  </div>
  <ul class="partenaires-grille" data-anime="cascade">${D.partenaires.map((p) => html`<li>${p.logo ? html`<img src="/assets/images/logos/${p.logo}.png" alt="${p.nom}" loading="lazy" height="60">` : html`<span class="partenaire-nom">${p.nom}</span>`}</li>`)}</ul>
</section>

${appel(c)}
`;
};
