import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../data/pages.js';
import { legalContent } from '../data/legal-content.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const originInput = process.env.PUBLIC_ORIGIN || '';
const origin = originInput ? new URL(originInput).origin : '';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const source = await readFile(path.join(root, 'index.html'), 'utf8');
const staticFooter = '<footer class="site-footer"><p>Comparateur Pro · service d’orientation, pas un assureur.</p><p><a href="/informations/partenaires-transparence">Partenaires et transparence</a> · <a href="/informations/confidentialite">Confidentialité</a> · <a href="/informations/mentions-legales">Mentions légales</a> · <a href="/">Accueil</a></p></footer>';
const sourceShell = '<main id="main" class="page-wrap"><section class="loading-state"><p>Comparateur Pro</p><h1>Votre assurance professionnelle, à votre mesure.</h1><p>Chargement de votre espace d’orientation…</p></section></main>';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const directory of ['css','js','data','img','assets']) {
  try { await cp(path.join(root, directory), path.join(out, directory), { recursive: true }); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}

function childrenOf(page) {
  return pages.filter(child => child.path !== page.path && child.trail.length === page.trail.length + 1 && page.trail.every((part,index)=>child.trail[index]===part));
}
function staticMain(page) {
  if (page.path === '/') {
    const universes=['/assurances/activite-professionnelle','/assurances/protection-sociale','/assurances/epargne-retraite'].map(path=>pages.find(p=>p.path===path)).filter(Boolean);
    return `<main id="main" class="page-wrap" aria-labelledby="page-title"><section class="home-hero"><div class="hero-copy"><p class="eyebrow">Comparateur Pro · service d’orientation</p><h1 id="page-title">Votre activité mérite une assurance qui lui ressemble.</h1><p class="hero-lede">Explorez vos besoins et soyez orienté vers des assureurs partenaires. Les offres et conditions sont définies par ces assureurs.</p><div class="hero-actions"><a class="button button-primary" href="/assurances">Explorer les assurances</a><a class="button button-outline" href="/contact/diagnostic-assurances">Commencer le diagnostic</a></div><p class="hero-disclaimer">Comparateur Pro est un service d’orientation et de mise en relation, pas un assureur.</p></div></section><section class="section-block"><h2>Trois univers professionnels</h2><div class="universe-grid">${universes.map((p,i)=>`<article class="universe-card universe-${i+1}"><span class="universe-number">0${i+1}</span><div><h3><a href="${esc(p.path)}">${esc(p.title)}</a></h3><p>${esc(p.objective)}</p></div></article>`).join('')}</div></section><section class="section-block"><h2>Commencer par votre métier ou votre situation</h2><p><a href="/metiers">Parcourir les métiers</a> · <a href="/entreprises">Choisir mon profil d’entreprise</a> · <a href="/besoins">Parcourir les besoins</a> · <a href="/conseils">Voir les conseils</a></p></section></main>`;
  }
  const legal=legalContent[page.path];
  if(legal){
    const breadcrumb=`<nav class="breadcrumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/informations">Informations</a><span aria-hidden="true">/</span><span aria-current="page">${esc(legal.title)}</span></nav>`;
    return `<main id="main" class="page-wrap" aria-labelledby="page-title"><section class="legal-hero">${breadcrumb}<p class="eyebrow">${esc(legal.eyebrow)}</p><h1 id="page-title">${esc(legal.title)}</h1><p class="legal-summary-text">${esc(legal.summary)}</p><p class="legal-source">Version indiquée : ${esc(legal.updated)} · <a href="${esc(legal.source)}">Consulter la page source ↗</a></p></section><article class="legal-document">${legal.html}</article></main>`;
  }
  const crumbItems=[{label:'Accueil',href:'/'}];
  for(let i=0;i<page.trail.length;i++){
    const ancestor=pages.find(p=>p.trail.length===i+1&&p.trail.every((part,index)=>page.trail[index]===part));
    if(i===page.trail.length-1) crumbItems.push({label:page.trail[i]});
    else if(ancestor) crumbItems.push({label:page.trail[i],href:ancestor.path});
  }
  const crumbs=`<nav class="breadcrumbs" aria-label="Fil d’Ariane">${crumbItems.map((item,i)=>`${i?'<span aria-hidden="true">/</span>':''}${item.href?`<a href="${esc(item.href)}">${esc(item.label)}</a>`:`<span aria-current="page">${esc(item.label)}</span>`}`).join('')}</nav>`;
  const childPages=childrenOf(page);
  const childList=childPages.length?`<section class="section-block"><h2>Explorer les pages associées</h2><ul>${childPages.map(child=>`<li><a href="${esc(child.path)}">${esc(child.title)}</a> — ${esc(child.objective)}</li>`).join('')}</ul></section>`:'';
  const reference=page.seaUrl?`<p class="partner-route"><strong>Destination de campagne indiquée dans l’arborescence :</strong> <a href="${esc(page.seaUrl)}">Accéder à la page liée</a>. La destination et son formulaire restent à vérifier avant lancement.</p>`:'';
  const mainText=page.objective || `Repères pour comprendre ${page.title.toLowerCase()} et identifier les prochaines questions à poser.`;
  const next=page.path.startsWith('/contact/')?page.path:`/contact/diagnostic-assurances?besoin=${encodeURIComponent(page.title)}`;
  const details=childPages.length?'':`<section class="section-block"><h2>À clarifier avec l’assureur partenaire</h2><p>Les critères, garanties, exclusions et conditions dépendent de votre situation et des offres disponibles. Demandez les documents applicables avant toute décision.</p><details><summary>Quelles informations préparer ?</summary><p>Précisez votre activité, votre entreprise, le besoin et l’échéance. Les critères exacts sont à confirmer avec l’assureur partenaire.</p></details></section>`;
  return `<main id="main" class="page-wrap" aria-labelledby="page-title"><section class="page-hero">${crumbs}<div class="page-hero-grid"><div class="page-hero-copy"><p class="eyebrow">${esc(page.type)} · ${esc(page.priority)}</p><h1 id="page-title">${esc(page.title)}</h1><p class="page-lede">${esc(mainText)}</p><p class="page-role-note">Comparateur Pro vous oriente vers des assureurs partenaires; il n’est pas assureur.</p><div class="hero-actions"><a class="button button-primary" href="${esc(next)}">${esc(page.cta)}</a><a class="button button-outline" href="/assurances">Parcourir les assurances</a></div></div></div></section>${childList}<section class="detail-layout"><div class="detail-main"><h2>Comprendre votre prochaine étape</h2><p>${esc(mainText)}</p><p>Les conditions et contrats sont définis par les assureurs partenaires. La disponibilité d’une solution ou l’aboutissement d’une demande ne sont pas garantis.</p>${reference}</div></section>${details}</main>`;
}

for (const page of pages) {
  const route=page.path==='/'?'':page.path.replace(/^\//,'');
  const folder=path.join(out,route);
  await mkdir(folder,{recursive:true});
  const isApproved=page.indexApproved===true&&Boolean(origin);
  const canonical=isApproved?`<link rel="canonical" href="${esc(origin+page.path)}">`:'';
  const description=esc((page.objective||`Informations et orientation pour ${page.title}.`).slice(0,160));
  const title=esc(`${page.title} | Comparateur Pro`);
  const markup=staticMain(page).replace('</main>',`</main>${staticFooter}`);
  const html=source
    .replace('<meta name="description" content="Comparateur Pro vous oriente vers des assureurs partenaires selon votre activité, votre entreprise et vos besoins professionnels.">',`<meta name="description" content="${description}">`)
    .replace('<meta name="robots" content="noindex,follow">',`<meta name="robots" content="${isApproved?'index,follow':'noindex,follow'}">`)
    .replace('<meta property="og:title" content="Comparateur Pro — Assurance professionnelle">',`<meta property="og:title" content="${title}">`)
    .replace('<meta property="og:description" content="Un service d’orientation vers des assureurs partenaires pour les professionnels.">',`<meta property="og:description" content="${description}">`)
    .replace('<title>Comparateur Pro — Assurance professionnelle</title>',`<title>${title}</title>`)
    .replace('</head>',`${canonical}</head>`)
    .replace(sourceShell,markup);
  await writeFile(path.join(folder,'index.html'),html,'utf8');
}

const approved=origin?pages.filter(page=>page.indexApproved===true):[];
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${approved.map(page=>`  <url><loc>${esc(origin+page.path)}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(out,'sitemap.xml'),sitemap,'utf8');
await writeFile(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\n${origin?`Sitemap: ${origin}/sitemap.xml\n`:'# Configure PUBLIC_ORIGIN before publishing; no indexation is approved by default.\n'}`,'utf8');
await writeFile(path.join(out,'page-manifest.json'),JSON.stringify(pages.map(({path,title,priority,type,indexApproved,seaUrl,matchStatus})=>({path,title,priority,type,indexApproved,seaUrl,matchStatus})),null,2)+'\n','utf8');
const errorHtml=source.replace('<title>Comparateur Pro — Assurance professionnelle</title>','<title>Page introuvable | Comparateur Pro</title>').replace(sourceShell,'<main id="main" class="page-wrap"><section class="error-page"><p class="eyebrow">Erreur 404</p><h1>Cette page est introuvable.</h1><p>Le lien a peut-être changé ou l’adresse est incorrecte.</p><a class="button button-primary" href="/">Retour à l’accueil</a></section></main>');
await writeFile(path.join(out,'404.html'),errorHtml,'utf8');
console.log(`Static export ready: ${pages.length} routes in dist/ (${approved.length} indexable; PUBLIC_ORIGIN ${origin?'configured':'not configured'}).`);
