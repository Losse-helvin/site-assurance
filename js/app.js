import { pages } from '../data/pages.js';
import { navigation } from '../data/navigation.js';
import { legalReferences } from '../data/legal-references.js';
import { bindNavigation } from './navigation.js';
import { mountLeadForm } from './forms.js';
import { captureCampaignParams, preserveCampaignParams, trackEvent, enableTagManagerAfterConsent } from './tracking.js';

const app = document.querySelector('#app');
const pagePath = normalizePath(location.pathname);
const page = pages.find(item => normalizePath(item.path) === pagePath);
const pageMap = new Map(pages.map(item => [normalizePath(item.path), item]));
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const safeHref = value => {
  try {
    const url = new URL(value, location.origin);
    if (url.protocol !== 'https:' && url.origin !== location.origin) return '/';
    return esc(value);
  } catch { return '/'; }
};
function normalizePath(path) {
  if (!path || path === '/') return '/';
  return `/${path.replace(/^\/+|\/+$/g, '')}`;
}
function link(href, label, className = '') {
  return `<a class="${className}" href="${safeHref(href)}">${label}</a>`;
}
function leaf(page) { return page.trail?.at(-1) || 'Accueil'; }
function labelFor(path) { return pageMap.get(normalizePath(path))?.title || path; }
function findChildren(item) {
  if (!item || item.path === '/') return pages.filter(p => p.trail.length === 1 && p.path !== '/');
  return pages.filter(p => p.path !== item.path && p.trail.length === (item.trail?.length || 0) + 1 && (item.trail || []).every((part,index) => p.trail[index] === part));
}
function primaryHref(item) {
  if (item.seaUrl) return item.seaUrl;
  if (item.path.startsWith('/contact/')) return item.path;
  return `/contact/diagnostic-assurances?besoin=${encodeURIComponent(item.title)}`;
}
function ctaLink(item, text = item.cta) {
  const href = primaryHref(item);
  const external = /^https:\/\//.test(href);
  return `<a class="button button-primary" data-cta="${esc(text)}" href="${safeHref(href)}"${external ? ' rel="noopener"' : ''}>${esc(text)} <span aria-hidden="true">→</span></a>`;
}
function typeLabel(type) {
  const map = { 'Accueil':'Accueil', 'Page rubrique':'Repère', 'Page univers':'Univers', 'Page catégorie / LP de lead':'Assurance à étudier', 'Page offre / LP de lead':'Solution', 'Page offre / mise en relation':'Mise en relation', 'Page métier':'Votre métier', 'Page secteur':'Votre secteur', 'Page profil':'Votre entreprise', 'Page intention / LP de lead':'Votre besoin', 'Guide':'Guide pratique', 'Conversion':'Parcours de demande', 'Service':'Aide et contact', 'Information':'Information' };
  return map[type] || 'Comparateur Pro';
}
function breadCrumb(item) {
  if (!item || item.path === '/') return '';
  let links = [{ label:'Accueil', href:'/' }];
  const trail = item.trail || [];
  let priorPath = '';
  trail.forEach((part, i) => {
    let found = pages.find(p => p.title === part && p.trail.length === i + 1 && p.trail.slice(0, i + 1).every((v, j) => v === trail[j]));
    if (found && i < trail.length - 1) {
      priorPath = found.path;
      links.push({ label:part, href:found.path });
    } else if (i === trail.length - 1) links.push({ label:part });
  });
  return `<nav class="breadcrumbs" aria-label="Fil d’Ariane">${links.map((x,i) => `${i ? '<span aria-hidden="true">/</span>' : ''}${x.href ? link(x.href, esc(x.label)) : `<span aria-current="page">${esc(x.label)}</span>`}`).join('')}</nav>`;
}
function header() {
  const menu = navigation.map((item, i) => `<div class="nav-item"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-${i}" data-menu="${i}">${esc(item.label)} <span aria-hidden="true" class="chevron">⌄</span></button><div class="mega-menu" id="mega-${i}" hidden><div class="mega-intro"><span class="eyebrow">Explorer</span><h2>${esc(item.label)}</h2><p>${esc(item.description)}</p>${link(item.href, `Voir ${esc(item.label.toLowerCase())} <span aria-hidden="true">→</span>`, 'text-link')}</div><div class="mega-groups">${item.groups.map(group => `<section><h3>${esc(group.title)}</h3><ul>${group.links.map(([label, href]) => `<li>${link(href, `${esc(label)} <span aria-hidden="true">↗</span>`)}</li>`).join('')}</ul></section>`).join('')}</div></div></div>`).join('');
  return `<header class="site-header"><div class="header-inner"><a href="/" class="brand" aria-label="Comparateur Pro — accueil"><img src="/img/logo-comparateur-pro.png" width="1080" height="233" alt="Comparateur Pro"></a><button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span class="menu-lines" aria-hidden="true"></span><span class="sr-only">Ouvrir le menu</span></button><nav class="primary-navigation" id="primary-navigation" aria-label="Navigation principale">${menu}</nav><button class="search-toggle" aria-label="Rechercher une page" type="button"><span aria-hidden="true">⌕</span></button><a href="/contact/devis" class="button button-small header-cta">Demander des devis</a></div><div class="mobile-panel" hidden></div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="footer-main"><div class="footer-brand"><a href="/" class="footer-logo"><img src="/img/logo-comparateur-pro.png" width="1080" height="233" alt="Comparateur Pro"></a><p>Un service d’orientation et de mise en relation avec des assureurs partenaires. Comparateur Pro n’est pas un assureur.</p></div><div><h2>Explorer</h2><ul><li>${link('/assurances','Assurances à comparer')}</li><li>${link('/metiers','Votre métier')}</li><li>${link('/entreprises','Votre entreprise')}</li><li>${link('/besoins','Votre besoin')}</li><li>${link('/conseils','Conseils')}</li></ul></div><div><h2>Besoin d’aide ?</h2><ul><li>${link('/contact/devis','Demander des devis')}</li><li>${link('/assistance/nous-contacter','Nous contacter')}</li><li>${link('/informations/fonctionnement','Comment ça fonctionne')}</li><li>${link('/informations/partenaires-transparence','Partenaires et transparence')}</li></ul></div><div><h2>Informations</h2><ul><li>${link('/informations/mentions-legales','Mentions légales')}</li><li>${link('/informations/confidentialite','Confidentialité')}</li><li><button class="footer-cookie-button" type="button">Préférences cookies</button></li><li>${link('/informations/reclamations','Réclamations')}</li><li>${link('/informations/accessibilite','Accessibilité')}</li></ul></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Comparateur Pro</span><span>Les offres et conditions sont définies par les assureurs partenaires.</span></div></footer>`;
}
function cookieBanner() {
  const consent = (() => { try { return JSON.parse(localStorage.getItem('cp_consent_v1') || 'null'); } catch { return null; } })();
  if (consent) return '';
  return `<section class="cookie-banner" aria-label="Préférences de confidentialité"><div><strong>Vos choix de confidentialité</strong><p>Les outils de mesure d’audience ne sont pas activés sans votre accord. Les préférences sont enregistrées sur cet appareil.</p></div><div class="cookie-actions"><button class="button button-quiet" data-consent="essential">Continuer sans mesure</button><button class="button button-primary" data-consent="analytics">Autoriser la mesure</button></div></section>`;
}
function shell(content) {
  app.innerHTML = `${header()}<main id="main" class="page-wrap">${content}</main>${footer()}${cookieBanner()}<dialog class="search-dialog" aria-labelledby="search-title"><form method="dialog"><button class="dialog-close" aria-label="Fermer la recherche">×</button></form><p class="eyebrow">Recherche</p><h2 id="search-title">Que cherchez-vous ?</h2><label class="sr-only" for="site-search">Rechercher par assurance, métier, entreprise ou besoin</label><input id="site-search" type="search" placeholder="Ex. RC Pro, boulanger, locaux…" autocomplete="off"><div class="search-results" aria-live="polite"></div></dialog>`;
  attachGlobalEvents();
}
function card(item, kicker = '') {
  const icon = (item.title.match(/[A-ZÀ-Ü]/)?.[0] || 'C').toUpperCase();
  return `<article class="content-card"><div class="card-icon" aria-hidden="true">${esc(icon)}</div><div class="card-copy"><p class="card-kicker">${esc(kicker || typeLabel(item.type))}</p><h3>${link(item.path, esc(item.title))}</h3><p>${esc(item.objective || `Accéder au parcours ${item.title.toLowerCase()} et trouver les prochaines étapes.`)}</p><a class="arrow-link" href="${safeHref(item.path)}">Découvrir <span aria-hidden="true">→</span></a></div></article>`;
}
function trustStrip() {
  return `<section class="trust-strip" aria-label="Les engagements du service"><div><span class="trust-mark">01</span><p><strong>Vous choisissez votre entrée</strong><br>Par assurance, activité, profil ou besoin.</p></div><div><span class="trust-mark">02</span><p><strong>Votre demande est orientée</strong><br>Selon les offres partenaires réellement disponibles.</p></div><div><span class="trust-mark">03</span><p><strong>Les assureurs définissent leurs offres</strong><br>Conditions et contrats relèvent des partenaires.</p></div></section>`;
}
function homePage() {
  const universe = ['/assurances/activite-professionnelle','/assurances/protection-sociale','/assurances/epargne-retraite'].map(p => pageMap.get(p)).filter(Boolean);
  const needs = [
    ['Assurer mon entreprise','/assurances/activite-professionnelle'], ['Assurer mes locaux','/assurances/multirisque-pro/locaux-professionnels'],
    ['Couvrir ma responsabilité','/assurances/rc-pro'], ['Protéger mes salariés','/assurances/sante-prevoyance/protection-sociale-collective'],
    ['Me protéger comme dirigeant','/assurances/sante-prevoyance'], ['Préparer ma retraite','/assurances/epargne-retraite/per-individuel'],
    ['Changer ou renouveler','/besoins/changer-assurance-professionnelle'], ['Créer mon entreprise','/entreprises/creation-entreprise']
  ];
  const trades = ['/metiers/btp','/metiers/commerces','/metiers/hotellerie-restauration','/metiers/sante-professions-liberales','/metiers/services-conseil','/metiers/agriculture'].map(p => pageMap.get(p)).filter(Boolean);
  const guides = ['/conseils/assurances-obligatoires','/conseils/prix-assurance-pro','/conseils/rc-pro-ou-multirisque'].map(p=>pageMap.get(p)).filter(Boolean);
  return `<section class="home-hero"><div class="hero-copy"><p class="eyebrow"><span class="eyebrow-dot"></span> Le repère des professionnels</p><h1>Votre activité mérite une assurance <em>qui lui ressemble.</em></h1><p class="hero-lede">Comparez vos besoins, explorez les solutions disponibles et soyez orienté vers des assureurs partenaires. Simplement, sans promesse floue.</p><div class="hero-actions">${link('/assurances','Explorer les assurances','button button-primary')}${link('/informations/fonctionnement','Comprendre notre rôle','button button-outline')}</div><p class="hero-disclaimer">Comparateur Pro est un service d’orientation et de mise en relation, pas un assureur.</p></div><div class="orientation-card"><div class="orientation-card-top"><span class="status-dot"></span><span>Commencer par votre besoin</span><span class="orientation-index">01 / 03</span></div><h2>Comment pouvons-nous vous orienter ?</h2><p>Choisissez une première piste. Vous pourrez préciser votre situation ensuite.</p><form class="orientation-form" id="orientation-form"><label for="quick-need">Mon besoin</label><select id="quick-need" name="need"><option value="">Sélectionner</option><option value="Assurer mon entreprise">Assurer mon entreprise</option><option value="Assurer mes locaux">Assurer mes locaux</option><option value="Protéger mes salariés">Protéger mes salariés</option><option value="Me protéger comme dirigeant">Me protéger en tant que dirigeant</option><option value="Changer d’assurance">Changer ou renouveler mon assurance</option><option value="Créer mon entreprise">Créer mon entreprise</option><option value="Comparer les tarifs">Comparer les tarifs</option></select><label for="quick-activity">Mon métier (facultatif)</label><select id="quick-activity" name="activity"><option value="">Choisir un secteur</option>${trades.map(item=>`<option value="${esc(item.title)}">${esc(item.title)}</option>`).join('')}</select><button class="button button-primary button-full" type="submit">Continuer vers mon parcours <span aria-hidden="true">→</span></button><span class="form-hint">Quelques étapes, sans engagement de souscription.</span></form><div class="orientation-card-foot"><span aria-hidden="true">↳</span> Vous savez déjà ce qu’il vous faut ? ${link('/assurances','Voir les assurances')}</div></div><div class="hero-stamp"><span>PRO</span><small>À chaque activité<br>son point de départ</small></div></section><div class="home-proofline"><span>Pour les indépendants</span><i></i><span>Pour les entreprises</span><i></i><span>Pour les équipes</span></div><section class="section-block universe-section"><div class="section-heading"><div><p class="eyebrow">Nos univers</p><h2>Vos besoins professionnels,<br><em>trois portes d’entrée.</em></h2></div>${link('/assurances','Toutes les assurances <span aria-hidden="true">→</span>','text-link')}</div><div class="universe-grid">${universe.map((item,i)=>`<article class="universe-card universe-${i+1}"><span class="universe-number">0${i+1}</span><div><p class="card-kicker">${['Protéger l’activité','Protéger les personnes','Préparer l’avenir'][i]}</p><h3>${link(item.path,esc(item.title))}</h3><p>${esc(item.objective)}</p>${link(item.path,'Explorer cet univers <span aria-hidden="true">→</span>','arrow-link')}</div></article>`).join('')}</div></section><section class="section-block needs-section"><div class="section-heading"><div><p class="eyebrow">Par où commencer ?</p><h2>Choisissez votre <em>besoin du moment.</em></h2></div><p>Pas besoin de connaître le nom d’un contrat : commencez par votre situation.</p></div><div class="need-grid">${needs.map(([label,href],i)=>`<a class="need-link" href="${safeHref(href)}"><span class="need-number">0${i+1}</span><span>${esc(label)}</span><span class="need-arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section><section class="section-block trade-section"><div class="section-heading"><div><p class="eyebrow">Par activité</p><h2>Votre métier, <em>vos repères.</em></h2></div>${link('/metiers','Tous les métiers <span aria-hidden="true">→</span>','text-link')}</div><div class="trade-grid">${trades.map((item,i)=>`<a class="trade-tile" href="${safeHref(item.path)}"><span class="trade-tile-number">0${i+1}</span><span>${esc(item.title)}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></section><section class="process-section"><div class="process-head"><p class="eyebrow">Un parcours lisible</p><h2>De votre question à la bonne <em>mise en relation.</em></h2><p>Nous vous aidons à préciser le besoin. Les assureurs partenaires étudient ensuite la demande et définissent les offres qu’ils peuvent proposer.</p></div><div class="process-steps"><article><span>01</span><h3>Vous expliquez votre situation</h3><p>Par métier, taille d’entreprise ou sujet à couvrir.</p></article><article><span>02</span><h3>Nous orientons votre demande</h3><p>Vers les solutions et partenaires correspondant au parcours, selon leur disponibilité.</p></article><article><span>03</span><h3>Vous échangez avec l’assureur</h3><p>Il précise ses conditions, son offre et la suite à donner.</p></article></div><p class="process-caveat">La disponibilité d’un partenaire et l’aboutissement d’une demande ne sont pas garantis.</p></section>${trustStrip()}<section class="section-block guide-section"><div class="section-heading"><div><p class="eyebrow">Comprendre avant de choisir</p><h2>Des repères pour <em>mieux décider.</em></h2></div>${link('/conseils','Tous les conseils <span aria-hidden="true">→</span>','text-link')}</div><div class="guide-grid">${guides.map((item,i)=>`<article class="guide-card"><span class="guide-index">0${i+1} / GUIDE</span><h3>${link(item.path,esc(item.title))}</h3><p>${esc(item.objective)}</p>${link(item.path,'Lire le guide <span aria-hidden="true">→</span>','arrow-link')}</article>`).join('')}</div></section><section class="closing-cta"><div><p class="eyebrow">Un premier pas, à votre rythme</p><h2>Vous hésitez sur la bonne porte ?</h2><p>Le parcours de diagnostic vous aide à préciser les informations utiles à votre demande.</p></div>${link('/contact/diagnostic-assurances','Commencer mon diagnostic <span aria-hidden="true">→</span>','button button-light')}</section>`;
}

function pageIntro(item) {
  const desc = item.objective || `Découvrez les informations utiles concernant ${item.title.toLowerCase()} et les options de mise en relation avec les assureurs partenaires.`;
  return `<section class="page-hero">${breadCrumb(item)}<div class="page-hero-grid"><div class="page-hero-copy"><div class="page-tags"><span class="eyebrow">${esc(typeLabel(item.type))}</span><span class="priority-tag">${esc(item.priority || 'P1')} · priorité du cadrage</span></div><h1>${esc(item.title)}</h1><p class="page-lede">${esc(desc)}</p><p class="page-role-note">Comparateur Pro vous oriente vers des assureurs partenaires. Les conditions et contrats relèvent de ces assureurs.</p><div class="hero-actions">${ctaLink(item)}${link('/contact/diagnostic-assurances?besoin='+encodeURIComponent(item.title),'Préciser mon besoin <span aria-hidden="true">→</span>','button button-outline')}</div></div><aside class="page-hero-aside"><span class="aside-number">${String(item.priority || 'P1')}</span><div class="aside-rule"></div><p>Un point de départ pour comprendre votre situation et identifier les prochaines questions à poser.</p>${item.seaUrl ? `<p class="sea-note">Cette page est rattachée à une destination campagne déjà renseignée. Son contenu et son parcours restent à valider.</p>` : ''}</aside></div></section>`;
}
function questionBlock(item) {
  const key = (item.path + ' ' + item.title).toLowerCase();
  let questions = [
    ['Quelles informations préparer ?', `La réponse dépend de votre activité et de votre situation. Décrivez votre besoin sans supposer qu’une garantie ou une condition s’applique : l’assureur partenaire précisera les informations nécessaires.`],
    [`Comment étudier ${item.title.toLowerCase()} ?`, `Commencez par préciser votre activité, votre entreprise et l’objet de la demande. Les critères exacts doivent être confirmés auprès des assureurs partenaires.`]
  ];
  if (key.includes('local') || key.includes('entrepôt') || key.includes('bureau') || key.includes('usine')) questions = [
    ['Quel type de local faut-il décrire ?', 'Précisez le type et l’usage du local ainsi que votre situation (propriétaire ou locataire) si cela concerne votre besoin. Les informations et critères d’acceptation sont à confirmer avec les partenaires.'],
    ['Une demande pour plusieurs sites est-elle possible ?', 'Le parcours multi-établissements est identifié dans le plan du site. Les capacités de chaque assureur partenaire restent à vérifier avant d’engager une demande.']
  ];
  else if (key.includes('tns') || key.includes('indépendant') || key.includes('dirigeant') || key.includes('madelin')) questions = [
    ['Pourquoi préciser le statut du dirigeant ?', 'Les parcours et solutions à étudier peuvent varier selon la situation professionnelle. Le statut sert à orienter la demande ; l’éligibilité et les conditions doivent être confirmées par l’assureur partenaire.'],
    ['Les règles fiscales s’appliquent-elles à tous ?', 'Les règles dépendent de la situation et de la réglementation applicable. Les contenus à caractère fiscal doivent être validés avant publication ; demandez une confirmation adaptée à votre cas.']
  ];
  else if (key.includes('collective') || key.includes('salari') || key.includes('mutuelle')) questions = [
    ['Quelles informations entreprise sont utiles ?', 'L’effectif, la situation actuelle et l’échéance peuvent aider à qualifier le besoin. Les critères précis et le périmètre d’une offre se vérifient avec les partenaires.'],
    ['Les mêmes conditions s’appliquent-elles à chaque entreprise ?', 'Non : les solutions dépendent notamment de la demande et de la proposition de l’assureur. Comparateur Pro ne garantit ni disponibilité ni conditions identiques.']
  ];
  else if (item.type === 'Guide' || item.section === 'Conseils et ressources') questions = [
    ['Ce contenu constitue-t-il un conseil personnalisé ?', 'Non. Cette page apporte des repères généraux et ne remplace pas l’étude de votre situation, les documents contractuels ou un conseil qualifié.'],
    ['Où vérifier les conditions applicables ?', 'Les informations contractuelles et les conditions définitives sont confirmées par l’assureur concerné. Les informations réglementaires doivent être revues avant mise en ligne.']
  ];
  return `<section class="criteria-section"><div class="section-heading"><div><p class="eyebrow">À clarifier selon votre situation</p><h2>Les bonnes questions <em>avant d’avancer.</em></h2></div><p>Les critères d’acceptation et les conditions dépendent des partenaires.</p></div><div class="criteria-grid"><article><span>01</span><h3>Votre contexte</h3><p>${esc(item.title)} concerne quelle activité, quelle structure et quelle échéance ?</p></article><article><span>02</span><h3>Votre priorité</h3><p>Quel risque ou besoin souhaitez-vous traiter en premier ? Distinguez l’essentiel des besoins complémentaires.</p></article><article><span>03</span><h3>Les critères de l’offre</h3><p>Demandez à l’assureur les garanties, exclusions, plafonds et conditions applicables avant toute décision.</p></article></div></section><section class="faq-section"><div class="faq-heading"><p class="eyebrow">Questions fréquentes</p><h2>À propos de <em>${esc(item.title.toLowerCase())}.</em></h2></div><div class="faq-list">${questions.map(([q,a])=>`<details><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
}
function relatedSection(item) {
  const children = findChildren(item);
  if (children.length) return '';
  const parent = item.trail?.length > 1 ? pages.find(p => p.trail.length === item.trail.length - 1 && p.trail.every((x,i)=>x===item.trail[i])) : null;
  let cards = children.length ? children.slice(0, 8) : parent ? findChildren(parent).filter(p=>p.path!==item.path).slice(0, 4) : [];
  if (!cards.length) cards = pages.filter(p=>p.section===item.section && p.path!==item.path && p.trail.length <= 2).slice(0,4);
  if (!cards.length) return '';
  return `<section class="section-block related-section"><div class="section-heading"><div><p class="eyebrow">Poursuivre votre exploration</p><h2>Pages liées à <em>votre parcours.</em></h2></div></div><div class="content-grid">${cards.map(x=>card(x)).join('')}</div></section>`;
}
function pageContent(item) {
  const children = findChildren(item);
  const formRoute = ['/contact/devis','/contact/rappel','/contact/diagnostic-assurances'].includes(item.path);
  if (formRoute) return `${pageIntro(item)}<section class="section-block form-section" id="request-form"><div id="lead-form-root"></div></section>${item.path==='/contact/diagnostic-assurances' ? questionBlock(item) : ''}`;
  if (item.path.startsWith('/informations/') || item.path.startsWith('/assistance/')) {
    const reference = legalReferences[item.path];
    const referenceBlock = reference ? `<div class="partner-route"><span class="partner-route-mark">REF</span><div><strong>Page de référence fournie</strong><p>Vous avez confirmé que cette référence s’applique au mini-site. Son contenu n’est pas recopié ici; vérifier sa date de mise à jour et les détails avant publication.</p></div><a class="text-link" href="${safeHref(reference.url)}">${esc(reference.label)} <span aria-hidden="true">↗</span></a></div>` : '';
    return `${pageIntro(item)}<section class="info-panel"><p class="eyebrow">Information à valider</p><h2>Cette page doit refléter le fonctionnement réel du service.</h2><p>${esc(item.objective || 'Les coordonnées, modalités et responsabilités associées à cette demande doivent être confirmées avant publication.')}</p><p>Les informations métier ou juridiques ne sont pas complétées ici par hypothèse. Elles seront intégrées après validation par les personnes responsables.</p>${referenceBlock}${link('/assistance/nous-contacter','Voir les informations de contact <span aria-hidden="true">→</span>','button button-outline')}</section>${relatedSection(item)}`;
  }
  if (item.section==='Conseils et ressources' || item.type==='Guide') {
    return `${pageIntro(item)}<section class="editorial-body"><aside class="editorial-toc"><span class="eyebrow">Dans ce guide</span><a href="#repere">Le sujet</a><a href="#criteres">Points à vérifier</a><a href="#questions">Questions fréquentes</a></aside><article><h2 id="repere">Comprendre le sujet</h2><p>${esc(item.objective || `Ce guide présente les repères liés à ${item.title.toLowerCase()}.`)}</p><p>Le contenu éditorial détaillé et les références applicables doivent être vérifiés avant publication. Les conditions contractuelles varient selon les assureurs partenaires et les situations.</p><div class="editorial-callout"><strong>À retenir</strong><p>Une information générale ne remplace pas la lecture des documents d’offre ni une validation adaptée à votre situation.</p></div><h2 id="criteres">Points à vérifier</h2><ul><li>Votre activité, votre statut et le besoin exact.</li><li>Les conditions, exclusions et limites prévues dans les documents de l’assureur.</li><li>La date de validité des informations réglementaires citées.</li></ul></article></section>${questionBlock(item)}${relatedSection(item)}`;
  }
  const childBlock = children.length ? `<section class="section-block child-section"><div class="section-heading"><div><p class="eyebrow">Choisir une catégorie</p><h2>Affinez votre <em>recherche.</em></h2></div></div><div class="content-grid">${children.map(x=>card(x)).join('')}</div></section>` : '';
  const detail = `<section class="detail-layout"><div class="detail-main"><p class="eyebrow">Votre point de départ</p><h2>Une orientation pensée pour <em>${esc(item.title.toLowerCase())}.</em></h2><p>${esc(item.objective || `Cette page vous aide à parcourir les informations relatives à ${item.title.toLowerCase()} et à identifier la suite de votre démarche.`)}</p><p>Comparateur Pro aide à qualifier une demande puis à la mettre en relation avec des assureurs partenaires, sous réserve de leurs offres et critères. Le service ne délivre pas de contrat et ne garantit pas qu’une proposition sera faite.</p>${item.seaUrl ? `<div class="partner-route"><span class="partner-route-mark">SEA</span><div><strong>Une destination de campagne est renseignée pour cette page</strong><p>L’accès direct est conservé. Le formulaire, le contenu et le suivi restent à contrôler avant lancement.</p></div>${link(item.seaUrl,'Accéder à la page liée <span aria-hidden="true">↗</span>','text-link')}</div>` : ''}</div><aside class="detail-aside"><p class="eyebrow">Votre prochaine étape</p><h3>Préciser le besoin</h3><p>Le parcours vous demandera uniquement les éléments utiles pour orienter votre demande.</p>${link(`/contact/diagnostic-assurances?besoin=${encodeURIComponent(item.title)}`,'Commencer le diagnostic <span aria-hidden="true">→</span>','button button-primary button-full')}<small>Mode démonstration : aucune demande n’est envoyée.</small></aside></section>`;
  return `${pageIntro(item)}${childBlock}${detail}${questionBlock(item)}${relatedSection(item)}<section class="closing-cta"><div><p class="eyebrow">Un parcours à votre rythme</p><h2>Prêt à préciser votre demande ?</h2><p>Le formulaire de démonstration n’envoie aucune donnée. L’intégration de production reste à configurer.</p></div>${link(`/contact/diagnostic-assurances?besoin=${encodeURIComponent(item.title)}`,'Commencer le diagnostic <span aria-hidden="true">→</span>','button button-light')}</section>`;
}
function categoryPage(item) {
  const children = findChildren(item);
  return `<section class="listing-hero">${breadCrumb(item)}<div class="listing-heading"><div><p class="eyebrow">${esc(typeLabel(item.type))}</p><h1>${esc(item.title)}</h1><p>${esc(item.objective || `Parcourez les pages et solutions associées à ${item.title.toLowerCase()}.`)}</p></div><div class="listing-cta">${ctaLink(item,'Trouver mon parcours')}</div></div></section><section class="section-block listing-content"><div class="section-heading"><div><p class="eyebrow">Une navigation selon votre priorité</p><h2>Explorez les <em>différentes pistes.</em></h2></div><p>Les informations détaillées seront adaptées à chaque activité, situation et offre partenaire validée.</p></div><div class="content-grid">${children.map(x=>card(x)).join('') || pages.filter(p=>p.section===item.title).map(x=>card(x)).join('')}</div></section>${trustStrip()}<section class="closing-cta"><div><p class="eyebrow">Besoin d’être orienté ?</p><h2>Décrivez votre situation.</h2><p>Le diagnostic progressif permet de commencer par l’essentiel.</p></div>${link('/contact/diagnostic-assurances','Commencer le diagnostic <span aria-hidden="true">→</span>','button button-light')}</section>`;
}
function searchResults(query) {
  const results = pages.filter(item => `${item.title} ${item.section} ${item.trail.join(' ')} ${item.objective}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
  return results.length ? `<ul>${results.map(item=>`<li>${link(item.path,`<span class="search-result-type">${esc(typeLabel(item.type))}</span><strong>${esc(item.title)}</strong><small>${esc(item.section)}</small>`)}</li>`).join('')}</ul>` : `<p class="empty-results">Aucun résultat. Essayez un autre mot-clé.</p>`;
}
function attachGlobalEvents() {
  bindNavigation(app,{ navigation, preserveCampaignParams, trackEvent, pageInfo:{path:pagePath,type:page?.type||'Accueil',priority:page?.priority||''} });
  app.querySelectorAll('[data-consent]').forEach(button=>button.addEventListener('click',()=>{
    const enabled = button.dataset.consent==='analytics';
    try { localStorage.setItem('cp_consent_v1',JSON.stringify({essential:true,analytics:enabled,updatedAt:new Date().toISOString()})); } catch {}
    enableTagManagerAfterConsent();
    app.querySelector('.cookie-banner')?.remove();
  }));
  app.querySelector('.footer-cookie-button')?.addEventListener('click',()=>{
    try { localStorage.removeItem('cp_consent_v1'); } catch {}
    location.reload();
  });
  const dialog=app.querySelector('.search-dialog');
  app.querySelector('.search-toggle')?.addEventListener('click',()=>{dialog.showModal();app.querySelector('#site-search').focus();});
  dialog?.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());
  const search=app.querySelector('#site-search');
  search?.addEventListener('input',()=>{app.querySelector('.search-results').innerHTML=search.value.trim()?searchResults(search.value.trim()):'<p class="empty-results">Saisissez un mot-clé pour afficher les pages correspondantes.</p>';});
  app.querySelector('#orientation-form')?.addEventListener('submit',event=>{
    event.preventDefault(); const form=event.currentTarget; const need=form.elements.need.value; const activity=form.elements.activity.value;
    if (!need) { form.elements.need.focus(); form.elements.need.setCustomValidity('Choisissez le besoin qui vous correspond.'); form.reportValidity(); form.elements.need.setCustomValidity(''); return; }
    const params=new URLSearchParams({besoin:need}); if(activity) params.set('metier',activity);
    trackEvent('cta_click',{cta_name:'orientation_home',page_path:'/',page_type:'Accueil'});
    location.href=`/contact/diagnostic-assurances?${params.toString()}`;
  });
  const formRoot=app.querySelector('#lead-form-root');
  if(formRoot) mountLeadForm(formRoot);
  const firstH1=app.querySelector('h1'); if(firstH1) firstH1.id='page-title';
}
function updateMeta(item) {
  const title = item ? `${item.title} | Comparateur Pro` : 'Comparateur Pro — Assurance professionnelle';
  document.title=title;
  const description = item?.objective || 'Comparateur Pro vous oriente vers des assureurs partenaires selon votre activité, votre entreprise et vos besoins professionnels.';
  document.querySelector('meta[name="description"]')?.setAttribute('content',description.slice(0,160));
  const canonical=document.querySelector('link[rel="canonical"]');
  const approved=item?.indexApproved===true && Boolean(canonical);
  document.querySelector('meta[name="robots"]')?.setAttribute('content',approved?'index,follow':'noindex,follow');
  const ogTitle=document.querySelector('meta[property="og:title"]') || document.head.appendChild(Object.assign(document.createElement('meta'),{property:'og:title'})); ogTitle.content=title;
  const ogDesc=document.querySelector('meta[property="og:description"]') || document.head.appendChild(Object.assign(document.createElement('meta'),{property:'og:description'})); ogDesc.content=description.slice(0,160);
  document.documentElement.lang='fr';
}
function render404() {
  updateMeta(null);
  shell(`<section class="error-page"><p class="eyebrow">Erreur 404</p><h1>Cette page est introuvable.</h1><p>Le lien a peut-être changé ou l’adresse est incorrecte.</p>${link('/','Retour à l’accueil','button button-primary')}${link('/assurances','Parcourir les assurances <span aria-hidden="true">→</span>','text-link')}</section>`);
}
function render() {
  captureCampaignParams();
  if (pagePath==='/' || pagePath==='/index.html') {
    updateMeta(null); shell(homePage()); trackEvent('page_view',{page_path:'/',page_type:'Accueil'}); return;
  }
  if (!page) { render404(); return; }
  updateMeta(page);
  const content = page.type==='Page rubrique' || page.type==='Page univers' || page.path==='/metiers' || page.path==='/entreprises' || page.path==='/besoins' ? categoryPage(page) : pageContent(page);
  shell(content);
  trackEvent('page_view',{page_path:page.path,page_type:page.type,page_priority:page.priority});
  document.querySelector('#main')?.setAttribute('aria-labelledby','page-title');
}

render();
