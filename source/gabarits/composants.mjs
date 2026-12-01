/* Composants partagés par les pages : appel final, prix. */
import { html, brut } from '../../outils/gabarit.mjs';

export const appel = (c) => html`<section class="appel fond-lin" id="rendez-vous-gratuit">
  <div class="conteneur appel-grille">
    <div>
      <p class="surtitre">${c.t('commun.appel.surtitre')}</p>
      <h2 class="appel-titre" data-anime="lignes">${c.tb('commun.appel.titre')}</h2>
      <svg class="appel-trait" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M4 16 C 90 4, 210 22, 396 8" fill="none" stroke="#901814" stroke-width="3" stroke-linecap="round"/></svg>
      <p data-anime>${c.t('commun.appel.texte')}</p>
    </div>
    <div class="appel-actions" data-anime="cascade">
      <a class="bouton" href="${c.url('contact', 'rendez-vous')}" data-libelle="${c.libelle('contact')}" data-survol="magnetique">${c.t('commun.appel.rendezVous')}</a>
      <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.appel.whatsapp')}</a>
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appel.appeler')}</a>
    </div>
  </div>
</section>`;


/* Carte de tarif (pages Forfaits et Marketing) : nom, prix de départ ou « sur demande », ce qui est inclus. */
export const tarif = (c, f, court = false) => html`<li class="tarif${f.prix ? '' : ' tarif--libre'}" id="forfait-${f.cle}">
  <h3>${f.nom}</h3>
  <p class="tarif-phrase">${f.phrase}</p>
  ${f.prix
    ? html`<p class="prix" data-prix><span class="prix-des">${c.t('forfaits.prixDes')}</span> <strong class="prix-valeur">${f.prix}</strong><span class="prix-suite">.–${f.mois ? ' ' + c.s('forfaits.parMois') : ''}</span></p>`
    : html`<p class="prix prix--libre" data-prix><strong>${f.surDemande ? c.t('forfaits.surDemande') : c.t('forfaits.personnalisable')}</strong></p>`}
  <ul class="forfait-inclus">${(court ? f.inclus.slice(0, 3) : f.inclus).map((x) => html`<li>${x}</li>`)}</ul>
  <a class="bouton bouton--contour" href="${c.url('contact', 'rendez-vous', 'forfait=' + f.cle)}" data-libelle="${c.libelle('contact')}">${c.t('forfaits.demander')}</a>
</li>`;

/* Icône du site : trait 1,5, bouts arrondis, et la goutte rouge du logo en haut à droite. */
export const icone = (c, nom, classe = 'icone') => html`<svg class="${classe}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${c.donnees.icones[nom] || ''}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="4" r="2" fill="#901814"/></svg>`;

/* Questions fréquentes (réponses tirées du site actuel uniquement). */
export const faq = (c, liste) => html`<div class="faq-liste" data-anime="cascade">${liste.map((x) => html`<details class="faq-item"><summary><span>${x.q}</span><span class="faq-signe" aria-hidden="true"></span></summary><p>${x.r}</p></details>`)}</div>`;
