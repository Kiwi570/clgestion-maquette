/* Effets propres à CL Gestion (direction « Le grand livre »). Le socle gère l'ouverture, le voile en rideau,
   l'en-tête, les mesures et la bibliothèque d'effets posée par attributs dans les pages.
   Effets du plan (data-effet) : pile, ticket, tampon, rangee, onglets, ruban-creations, chiffre-geant, plan. */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordi = () => window.matchMedia('(min-width: 761px)').matches;

/* Statut « joignable maintenant », à l'heure de Genève (pas celle du visiteur), formulé en positif quand c'est fermé. */
function statut() {
  const zones = $$('[data-statut]');
  if (!zones.length) return;
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const parties = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map((p) => [p.type, p.value]));
  const j = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parties.weekday);
  const m = (+parties.hour) * 60 + (+parties.minute);
  const ouvre = j >= 1 && j <= 5;
  const ouvert = ouvre && m >= 540 && m < 1050;
  let texte;
  if (ouvert) texte = 'Joignable maintenant';
  else {
    let k = 0, jj = j;
    if (ouvre && m < 540) k = 0; else { do { jj = (jj + 1) % 7; k++; } while (jj === 0 || jj === 6); }
    const jour = k === 0 ? 'aujourd’hui' : k === 1 ? 'demain' : JOURS[jj];
    texte = `Joignable ${jour} dès 9 h`;
  }
  zones.forEach((z) => {
    z.classList.toggle('ouvert', ouvert);
    const t = $('[data-statut-texte]', z);
    if (t) t.textContent = texte;
  });
}

/* Pile de pièces comptables : à l'intro, les feuilles tombent en désordre puis se rangent ;
   au défilement, la pile s'évase doucement (effet « pile »). */
const DEPART = [[-260, -320, -38], [240, -380, 32], [-180, 260, 24], [300, 180, -28], [40, -460, 14]];
function pileDepart() {
  $$('.pile .piece').forEach((p, i) => {
    const [x, y, r] = DEPART[i % DEPART.length];
    gsap.set(p, { x, y, rotation: r, opacity: 0 });
  });
}
function jouerPile(tl, t) {
  const pieces = $$('.pile .piece');
  if (!pieces.length) return;
  tl.call(() => $('.pile')?.classList.add('vu'), null, t);
  pieces.forEach((p, i) => {
    const [x, y, r] = DEPART[i % DEPART.length];
    tl.fromTo(p, { x, y, rotation: r, opacity: 0 }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.7, ease: 'power3.out', immediateRender: false }, t + i * 0.11);
  });
  tl.fromTo('.piece-coche', { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.4)', immediateRender: false }, t + pieces.length * 0.11 + 0.45);
}
function pileDefilement() {
  const hero = $('.hero');
  if (!hero || !$('.pile')) return;
  $$('.pile .piece-deco').forEach((d, i, tous) => {
    const n = tous.length - 1;
    gsap.fromTo(d, { y: 0, rotation: 0 }, {
      y: -(i * (ordi() ? 16 : 9)), rotation: (i - n / 2) * 4.5, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
}

/* Après l'intro, la pile respire doucement (elle bouge seule, sans rien demander). */
function pileFlottante() {
  const pile = $('.pile');
  if (!pile) return;
  boucle(pile, (dt, t) => { gsap.set(pile, { y: Math.sin(t * 1.1) * 5, rotation: Math.sin(t * 0.7) * 0.9 }); });
}

/* Ticket de caisse qui se déroule au défilement (effet « ticket »). */
function ticket() {
  const t = $('.ticket');
  if (!t) return;
  gsap.fromTo(t, { clipPath: 'inset(0% 0% 78% 0%)', y: -30 }, {
    clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'none',
    scrollTrigger: { trigger: t, start: 'top 88%', end: 'top 30%', scrub: 0.5, invalidateOnRefresh: true },
  });
}

/* Tampon « Pris en charge » qui frappe la troisième étape, puis l'étape encaisse le coup (effet « tampon »). */
function tampon() {
  const tp = $('.tampon');
  if (!tp) return;
  const etape = tp.closest('.etape');
  ST.create({
    trigger: etape, start: 'top 72%', once: true,
    onEnter: () => {
      gsap.timeline()
        .fromTo(tp, { opacity: 0, scale: 2.6, rotation: -24 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.42, ease: 'power4.in' })
        .fromTo(etape, { y: 0 }, { y: 5, duration: 0.08, ease: 'power2.out', yoyo: true, repeat: 1 }, '>-0.02');
    },
  });
}

/* Rangée qui glisse à l'horizontale pendant que la section passe (ordinateur et tablette ; au doigt sur téléphone). */
function rangees() {
  $$('[data-effet="rangee"], [data-effet="ruban-creations"]').forEach((r) => {
    const fenetre = r.parentElement;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      gsap.fromTo(r, { x: 0 }, {
        x: () => -Math.max(0, r.scrollWidth - fenetre.clientWidth + 40), ease: 'none',
        scrollTrigger: { trigger: r.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  });
}

/* Onglets collants de la page Fiduciaire : l'onglet de la partie lue est signalé, son soulignement glisse. */
function onglets() {
  const barre = $('[data-onglets]');
  if (!barre) return;
  const liens = $$('a', barre);
  const marque = $('.onglets-marque', barre);
  const placer = (a) => {
    liens.forEach((l) => l.toggleAttribute('aria-current', l === a));
    if (a) { if (a.getAttribute('aria-current') !== null) a.setAttribute('aria-current', 'true'); gsap.to(marque, { x: a.offsetLeft, width: a.offsetWidth, duration: 0.45, ease: 'power3.out' }); }
  };
  liens.forEach((a) => {
    const cible = document.getElementById(a.hash.slice(1));
    if (!cible) return;
    ST.create({ trigger: cible, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && placer(a) });
  });
  /* Repère mesuré à l'arrêt du défilement aussi (un saut direct ne déclenche pas onToggle). */
  ST.addEventListener('scrollEnd', () => {
    const milieu = innerHeight * 0.55;
    const actif = liens.find((a) => { const c = document.getElementById(a.hash.slice(1)); if (!c) return false; const r = c.getBoundingClientRect(); return r.top <= milieu && r.bottom > milieu; });
    if (actif) placer(actif);
  });
  gsap.set(marque, { x: liens[0].offsetLeft, width: liens[0].offsetWidth });
}

/* Chiffre géant de la page Forfaits : les chiffres roulent comme un compteur mécanique (effet « chiffre-geant »). */
function chiffreGeant(tl, t) {
  const bloc = $('[data-effet="chiffre-geant"]');
  if (!bloc) return;
  /* Chaque colonne affiche son chiffre en premier (sans JavaScript aussi) ; elle part de 19 chiffres plus bas et remonte. */
  $$('.rouleau-piste', bloc).forEach((c, i) => {
    const o = { yPercent: 0, duration: 1.1 + i * 0.2, ease: 'power3.out' };
    if (tl) tl.fromTo(c, { yPercent: -95 }, { ...o, immediateRender: false }, t);
    else gsap.fromTo(c, { yPercent: -95 }, { ...o, delay: 0.2 });
  });
  gsap.to(bloc, { y: -40, ease: 'none', scrollTrigger: { trigger: bloc.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* Trouveur de forfait : trois questions, une suggestion tirée des vrais forfaits. */
function trouveur() {
  const f = $('[data-trouveur]');
  if (!f) return;
  const res = $('[data-trouveur-resultat]', f);
  const FORFAITS = JSON.parse($('#forfaits-donnees').textContent);
  const q3 = $('[data-q3]', f);
  const maj = () => {
    const v = Object.fromEntries(new FormData(f));
    q3.hidden = v.profil === 'particulier' || v.profil === 'independant';
    let cles = [];
    if (v.profil === 'independant') cles = v.marketing === 'oui' ? ['independant', 'branding-web'] : ['independant'];
    else if (v.profil === 'creer') cles = v.marketing === 'oui' ? (v.employes === 'deux' ? ['start-up'] : ['start-up', 'sur-mesure']) : (v.employes === 'deux' ? ['lancement'] : v.employes === 'trois' ? ['creation', 'accompagnement'] : ['sur-mesure']);
    else if (v.profil === 'societe') cles = (v.employes === 'plus' ? ['sur-mesure'] : ['accompagnement']).concat(v.marketing === 'oui' ? ['branding-web'] : []);
    else if (v.profil === 'particulier') cles = ['heure'];
    if (!v.profil) { res.hidden = true; return; }
    res.hidden = false;
    const cartes = cles.map((k) => FORFAITS[k]).filter(Boolean);
    $('[data-trouveur-liste]', res).innerHTML = cartes.map((x) => `<li><strong>${x.nom}</strong><span>${x.prix}</span></li>`).join('');
    const lien = $('[data-trouveur-lien]', res);
    lien.href = lien.dataset.base + '?forfait=' + encodeURIComponent(cles[0]) + '#rendez-vous';
    gsap.fromTo(res, { y: 10, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
  };
  f.addEventListener('change', maj);
  maj();
}

/* Onglets des familles de forfaits (Fiduciaire, Marketing, Tout inclus) : vrais boutons, panneaux en fondu. */
function familles() {
  const liste = $('[data-familles]');
  if (!liste) return;
  const boutons = $$('[role="tab"]', liste);
  const ouvrir = (b, focus) => {
    boutons.forEach((x) => { const sel = x === b; x.setAttribute('aria-selected', sel); x.tabIndex = sel ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !sel; });
    const p = document.getElementById(b.getAttribute('aria-controls'));
    gsap.fromTo($$('.tarif', p), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
    if (focus) b.focus();
    ST.refresh();
  };
  boutons.forEach((b, i) => {
    b.addEventListener('click', () => ouvrir(b));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); ouvrir(boutons[(i + (e.key === 'ArrowRight' ? 1 : boutons.length - 1)) % boutons.length], true); }
    });
  });
  /* Lien profond : #marketing ou #tout-inclus ouvre la bonne famille. */
  const h = location.hash.slice(1);
  const b = boutons.find((x) => x.dataset.famille === h) || boutons[0];
  boutons.forEach((x) => { document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b; x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
  addEventListener('hashchange', () => { const x = boutons.find((y) => y.dataset.famille === location.hash.slice(1)); if (x) ouvrir(x); });
}

/* Plan dessiné de la page Contact : les rues se tracent, l'épingle tombe (effet « plan »). */
function plan() {
  const p = $('[data-effet="plan"]');
  if (!p) return;
  const epingle = $('.plan-epingle', p);
  gsap.fromTo(epingle, { y: -60, opacity: 0 }, { y: 0, opacity: 1, ease: 'bounce.out', duration: 0.9, scrollTrigger: { trigger: p, start: 'top 70%', once: true } });
  gsap.fromTo(p, { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
}

/* Formulaire de rendez-vous par étapes. */
async function formulaire() {
  const fpe = $('.fpe');
  if (!fpe) return;
  try {
    const { init } = await import('./formulaire-par-etapes.js?v=1');
    const choix = new URLSearchParams(location.search).get('forfait');
    const sel = $('#f-forfait');
    if (choix && sel && [...sel.options].some((o) => o.value === choix)) sel.value = choix;
    init(fpe, { mailto: '', defilement: true });
    fpe.addEventListener('formulaire:envoye', () => {
      const fin = $('.fpe__fin', fpe);
      requestAnimationFrame(() => fin && fin.scrollIntoView({ block: 'center' }));
    });
  } catch (err) { console.error('[clgestion] formulaire', err); }
}

/* Titre d'ouverture de chaque page : surtitre, lignes qui montent de leur masque, puis le reste. */
function ouvertureDepart() {
  gsap.set('.hero-ligne', { yPercent: 140 });
  gsap.set('.hero-sur, .hero-intro, .hero-actions, .hero-info, [data-o-apres]', { y: 16, opacity: 0 });
}
function ouvertureTitre(tl, t) {
  if (!$('.hero-titre')) return;
  tl.call(() => $$('.hero-titre, .hero-sur, .hero-intro, .hero-actions, .hero-info, [data-o-apres]').forEach((e) => e.classList.add('vu')), null, t);
  tl.fromTo('.hero-sur', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, immediateRender: false }, t)
    .fromTo('.hero-ligne', { yPercent: 140 }, { yPercent: 0, duration: 0.85, stagger: 0.11, ease: 'power4.out', immediateRender: false }, t + 0.05)
    .fromTo('.hero-intro, .hero-actions, .hero-info, [data-o-apres]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, immediateRender: false }, t + 0.35);
}

demarrer({
  preparer() {
    statut();
    if (!gsap) return;
    pileDefilement();
    quand('pret', pileFlottante);
    ticket();
    tampon();
    rangees();
    onglets();
    plan();
    trouveur();
    familles();
    formulaire();
  },
  /* Intro (moins de 3 s) : logo et trait sur le papier, le logo glisse jusqu'à l'objet d'ouverture,
     le panneau s'ouvre en cercle ; sur l'accueil, les pièces tombent et se rangent pendant que le titre monte. */
  jouer() {
    if (!gsap) return null;
    ouvertureDepart();
    if ($('.pile')) pileDepart();
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5 })
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.7);
    versObjet(tl, { a: 0.85, duree: 0.45, ouverture: 0.75 });
    jouerPile(tl, 1.15);
    ouvertureTitre(tl, 1.35);
    chiffreGeant(tl, 1.4);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-ligne, .hero-sur, .hero-intro, .hero-actions, .hero-info, [data-o-apres], .pile .piece', { clearProps: 'transform,opacity' });
    gsap.set('.piece-coche', { clearProps: 'transform' });
    gsap.set('.tampon', { opacity: 1, scale: 1, rotation: -8 });
    gsap.set('.rouleau-piste', { yPercent: 0 });
  },
  /* Arrivée par le voile : la page se découvre, puis son titre monte. */
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    ouvertureDepart();
    if ($('.pile')) { pileDepart(); jouerPile(tl, 0.1); }
    ouvertureTitre(tl, 0.15);
    chiffreGeant(tl, 0.2);
  },
});
