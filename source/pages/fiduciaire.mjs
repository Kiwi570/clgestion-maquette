/* Entreprises & conseil : photo plein cadre, titre à gauche ; registres des services, chacun relié au forfait qui l'inclut. */
import { html } from '../../outils/gabarit.mjs';
import { appel } from '../gabarits/composants.mjs';

export const page = { cle: 'fiduciaire', fichier: 'fiduciaire', imagePartage: 'grok/fiduciaire-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.services;
  const F = Object.fromEntries([...c.donnees.forfaits.fiduciaire].map((f) => [f.cle, f]));
  const inclus = (cles) => (cles && cles.length ? html`<p class="registre-inclus">${c.t('fiduciaire.inclus')} ${cles.map((k, i) => html`${i ? ' · ' : ''}<a href="${c.url('forfaits', 'forfait-' + k)}" data-libelle="${c.libelle('forfaits')}">${F[k].nom} <span class="registre-prix">${c.s('forfaits.prixDes')} ${F[k].prix}.–</span></a>`)}</p>` : '');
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
    <a href="#conseil" data-sans-transition>${c.t('fiduciaire.conseil.surtitre')}</a>
    <a href="${c.url('particuliers')}" data-libelle="${c.libelle('particuliers')}" class="onglets-externe">${c.t('fiduciaire.versParticuliers')} <span aria-hidden="true">→</span></a>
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
      <p><a class="lien-fleche" href="${c.url('forfaits', 'comparer')}" data-libelle="${c.libelle('forfaits')}">${c.t('fiduciaire.entreprises.forfait')} <span aria-hidden="true">→</span></a></p>
    </div>
    <ol class="registre" data-anime="cascade">${S.entreprises.map((s, i) => html`<li class="registre-ligne"><span class="registre-num">${String(i + 1).padStart(2, '0')}</span><div><h3>${s.titre}</h3><p>${s.texte}</p>${inclus(s.forfaits)}</div></li>`)}</ol>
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
