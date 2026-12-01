/* Contact & rendez-vous : coordonnées et statut à gauche, porte d'entrée à droite ; demande en trois étapes ; plan dessiné. */
import { html, brut } from '../../outils/gabarit.mjs';
import { icone } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1168.webp' };

const ICONES = {
  independant: 'M8 26h18M8 18h18M8 10h12',
  creer: 'M6 28V12l11-5 11 5v16M13 28v-8h8v8',
  societe: 'M5 28h24M8 28V10h18v18M12 14h3M19 14h3M12 20h3M19 20h3',
  particulier: 'M6 16l11-9 11 9M9 14v14h16V14',
};

export default (c) => {
  const ct = c.site.contact;
  const F = 'contact.formulaire';
  const T = 'forfaits.trouveur.r1';
  const forfaits = [...c.donnees.forfaits.fiduciaire, ...c.donnees.forfaits.marketing, ...c.donnees.forfaits.toutInclus];
  const { besoins, preferences } = c.donnees.formulaire;
  return html`
<section class="ouv-contact" id="debut">
  <div class="conteneur ouv-contact-grille">
    <div>
      <p class="surtitre hero-sur" data-anime="gsap">${c.t('contact.surtitre')}</p>
      <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('contact.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('contact.titre2')}</em></span></span></h1>
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('contact.texte')}</p>
      <div class="hero-actions" data-anime="gsap"><a class="bouton" href="#rendez-vous" data-sans-transition data-action-principale data-survol="magnetique">${c.t('contact.action')}</a> <a class="bouton bouton--contour" href="${ct.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.appel.whatsapp')}</a></div>
      <p class="statut hero-info" data-anime="gsap" data-info-cle data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.horairesTexte')}</span><span class="statut-suite"> · ${c.t('commun.reponse')}</span></p>
      <dl class="coordonnees masque-ecran-tres-bas" data-o-apres data-anime="gsap">
        <div><dt>${c.t('contact.telephone')}</dt><dd><a href="tel:${ct.telephoneLien}">${ct.telephone}</a></dd></div>
        <div><dt>${c.t('contact.whatsapp')}</dt><dd><a href="${ct.whatsappLien}" target="_blank" rel="noopener">${ct.whatsapp}</a></dd></div>
        <div><dt>${c.t('contact.email')}</dt><dd><a href="mailto:${ct.email}">${ct.email}</a></dd></div>
        <div><dt>${c.t('contact.horaires')}</dt><dd>${c.t('commun.horairesTexte')}</dd></div>
      </dl>
    </div>
    ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.alt'), priorite: true, classe: 'ouv-contact-media', cadrage: '50% 55%', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  </div>
</section>

<section class="fpe fond-lin" id="rendez-vous" data-module="formulaire-par-etapes">
  <div class="conteneur fpe__cadre">
    <div class="fpe__tete">
      <p class="surtitre">${c.t(F + '.surtitre')}</p>
      <h2 class="fpe__h2" data-anime="lignes">${c.tb(F + '.titre')}</h2>
      <p class="fpe__intro" data-anime>${c.t(F + '.texte')}</p>
      <p class="fpe__note" data-anime>${c.site.contact.adresse}</p>
    </div>
    <div class="fpe__carton" data-anime>
      <form class="fpe__form" action="#" novalidate>
        <fieldset class="fpe__etape" data-etape="${c.s(F + '.e1')}">
          <legend class="fpe__legende"><h3 class="fpe__titre" tabindex="-1">${c.t(F + '.e1q')}</h3></legend>
          <div class="fpe__groupe fpe__cartes" role="radiogroup" data-libelle="${c.s(F + '.e1q')}">
            ${Object.keys(ICONES).map((k) => html`<label class="fpe__carte"><input type="radio" name="profil" value="${c.s(T + '.' + k)}" required>${icone(c, k, 'fpe__icone')}<span class="fpe__carte-titre">${c.t(T + '.' + k)}</span></label>`)}
          </div>
          <fieldset class="fpe__groupe" data-min="1" data-libelle="${c.s(F + '.e1b')}">
            <legend class="fpe__groupe-titre">${c.t(F + '.e1b')}</legend>
            <div class="fpe__puces">${besoins.map((b) => html`<label class="fpe__puce"><input type="checkbox" name="besoins" value="${b}"><span>${b}</span></label>`)}</div>
          </fieldset>

        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(F + '.e2')}">
          <legend class="fpe__legende"><h3 class="fpe__titre" tabindex="-1">${c.t(F + '.e2q')}</h3></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="f-prenom">${c.t(F + '.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required data-libelle="${c.s(F + '.prenom')}"></div>
            <div class="fpe__champ"><label for="f-nom">${c.t(F + '.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required data-libelle="${c.s(F + '.nom')}"></div>
            <div class="fpe__champ"><label for="f-email">${c.t(F + '.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required data-libelle="${c.s(F + '.email')}"></div>
            <div class="fpe__champ"><label for="f-tel">${c.t(F + '.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" data-libelle="${c.s(F + '.tel')}"></div>
          </div>
          <fieldset class="fpe__groupe" data-libelle="${c.s(F + '.preference')}">
            <legend class="fpe__groupe-titre">${c.t(F + '.preference')}</legend>
            <div class="fpe__puces">${preferences.map((p, i) => html`<label class="fpe__puce"><input type="radio" name="preference" value="${p}"${brut(i === 0 ? ' checked' : '')}><span>${p}</span></label>`)}</div>
          </fieldset>
          <div class="fpe__champ"><label for="f-forfait">${c.t(F + '.forfait')}</label>
            <select id="f-forfait" name="forfait" data-libelle="${c.s(F + '.forfait')}"><option value="">${c.t(F + '.aucun')}</option>${forfaits.map((f) => html`<option value="${f.cle}">${f.nom}</option>`)}</select></div>
          <div class="fpe__champ"><label for="f-message">${c.t(F + '.message')}</label><textarea id="f-message" name="message" rows="4" data-libelle="${c.s(F + '.message')}"></textarea></div>
          <p class="mention-donnees">${c.tb(F + '.donnees')}</p>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(F + '.e3')}" data-recap>
          <legend class="fpe__legende"><h3 class="fpe__titre" tabindex="-1">${c.t(F + '.e3q')}</h3></legend>
          <div class="fpe__recap"></div>
        </fieldset>
        <div class="fpe__nav">
          <button type="button" class="fpe__bouton fpe__bouton--ligne" data-precedent>${c.t(F + '.precedent')}</button>
          <button type="button" class="fpe__bouton" data-suivant>${c.t(F + '.suivant')}</button>
          <button type="submit" class="fpe__bouton">${c.t(F + '.envoyer')}</button>
        </div>
      </form>
      <div class="fpe__fin" hidden>
        <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
        <span class="tampon tampon--recu" aria-hidden="true" data-grille="retour">${c.t(F + '.recu')}</span>
        <h3 tabindex="-1">${c.t(F + '.merci')}</h3>
        <p>${c.t(F + '.resume')}</p>
        <p data-resume></p>
        <div class="fpe__fin-actions"><button type="button" class="fpe__bouton fpe__bouton--ligne" data-recommencer>${c.t(F + '.recommencer')}</button></div>
      </div>
    </div>
  </div>
</section>

<section class="plan-section conteneur" id="plan">
  <div class="plan-texte">
    <p class="surtitre">${c.t('contact.adresse')}</p>
    <h2 data-anime="lignes">${c.t('contact.planTitre')}</h2>
    <p data-anime>${c.t('contact.planTexte')}</p>
    <p data-anime><a class="bouton bouton--contour" href="https://www.google.com/maps/search/?api=1&query=Avenue%20de%20Frontenex%208%2C%201207%20Gen%C3%A8ve" target="_blank" rel="noopener">${c.t('contact.planLien')}</a></p>
  </div>
  <figure class="plan" data-effet="plan" data-visuel>
    <svg viewBox="0 0 600 420" role="img" aria-label="${c.s('contact.plan')}">
      <rect width="600" height="420" fill="#EFE8DC"/>
      <path class="plan-lac" d="M0 0H330C300 60 250 120 170 170C110 210 40 230 0 236Z" fill="#CFD8D6"/>
      <g fill="none" stroke="#FBF9F4" stroke-width="10" stroke-linecap="round" data-fx="trace">
        <path data-fx-trait d="M150 190C230 160 330 150 600 140"/>
        <path data-fx-trait d="M210 420C250 330 300 240 330 0"/>
        <path data-fx-trait d="M60 420C160 330 240 300 600 300"/>
        <path data-fx-trait d="M420 0C430 120 440 260 470 420"/>
        <path data-fx-trait d="M330 150C380 210 430 230 600 220"/>
      </g>
      <g fill="none" stroke="#FBF9F4" stroke-width="4" stroke-linecap="round"><path d="M260 420C300 360 360 330 420 320M520 0C510 90 530 170 600 190M330 300C340 350 350 380 360 420M150 300C170 260 190 240 230 230M480 300C520 330 560 340 600 360"/></g>
      <path d="M470 40C520 30 580 50 590 100C600 150 540 170 500 150C460 130 430 60 470 40Z" fill="#D9DEC9"/>
      <g fill="none" stroke="#D8CFBF" stroke-width="2"><path d="M0 250C80 240 140 220 180 196M0 270C90 262 160 240 196 214"/></g>
      <text x="62" y="70" class="plan-etiquette plan-etiquette--lac">${c.t('contact.planLac')}</text>
      <text x="470" y="384" class="plan-etiquette">${c.t('contact.planQuartier')}</text>
      <g class="plan-epingle" transform="translate(372 205)">
        <path d="M0 0C-16-18-22-28-22-38A22 22 0 0 1 22-38C22-28 16-18 0 0Z" fill="#901814"/>
        <circle cy="-38" r="8" fill="#F5F1EA"/>
      </g>
      <text x="398" y="182" class="plan-etiquette plan-etiquette--cl">CL Gestion</text>
    </svg>
    <figcaption>${c.t('contact.plan')}</figcaption>
  </figure>
</section>
`;
};
