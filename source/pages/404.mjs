/* Page 404 : la chemise vide. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('introuvable.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.tb('introuvable.titre')}</span></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <div class="hero-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('introuvable.contact') })}</div>
    <p class="hero-info" data-anime="gsap" data-info-cle>${c.site.contact.telephone} · ${c.site.contact.email}</p>
  </div>
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>
`;
