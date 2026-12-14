import { access, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../data/pages.js';
import { navigation } from '../data/navigation.js';
import { legalReferences } from '../data/legal-references.js';
import { legalContent } from '../data/legal-content.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
await access(path.join(dist,'404.html'));
const robots=await readFile(path.join(dist,'robots.txt'),'utf8');
const sitemap=await readFile(path.join(dist,'sitemap.xml'),'utf8');
assert.ok(robots.includes('Allow: /'),'Robots file should allow crawl and use page-level noindex by default');
assert.equal((sitemap.match(/<url>/g)||[]).length,0,'Unapproved pages must not be listed in sitemap');
const counts=pages.reduce((a,p)=>{a[p.priority]=(a[p.priority]||0)+1;return a;},{});
assert.equal(pages.length,111,'Expected all 111 source-of-truth pages');
assert.equal(counts.P1,56,'Expected 56 P1 pages');
assert.equal(counts.P2,55,'Expected 55 P2 pages');
assert.equal(new Set(pages.map(p=>p.path)).size,111,'Every page route should be unique');
for(const page of pages){
  const route=path.join(dist,page.path==='/'?'':page.path.replace(/^\//,''),'index.html');
  await access(route);
  const html=await readFile(route,'utf8');
  assert.match(html,/<h1(?:\s[^>]*)?>/,`Missing semantic H1 for ${page.path}`);
  assert.match(html,/<meta name="robots" content="noindex,follow">/,`Unapproved page must remain noindex: ${page.path}`);
  assert.match(html,new RegExp(`<title>${page.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')} \\| Comparateur Pro<\\/title>`),`Unique title missing on ${page.path}`);
}
const knownRoutes=new Set(pages.map(page=>page.path));
let internalLinkCount=0;
for(const page of pages){
  const route=path.join(dist,page.path==='/'?'':page.path.slice(1),'index.html');
  const html=await readFile(route,'utf8');
  for(const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
    const href=match[1].replaceAll('&amp;','&');
    if(!href.startsWith('/')) continue;
    let internal=new URL(href,'https://site.invalid').pathname;
    if(internal.length>1&&internal.endsWith('/')) internal=internal.slice(0,-1);
    assert.ok(knownRoutes.has(internal),`Broken internal link ${href} found on ${page.path}`);
    internalLinkCount++;
  }
}
for(const [routePath,reference] of Object.entries(legalReferences)){
  assert.ok(pages.some(page=>page.path===routePath),`Legal reference route missing: ${routePath}`);
  const route=path.join(dist,routePath.slice(1),'index.html');
  const html=await readFile(route,'utf8');
  assert.ok(html.includes(reference.url),`Supplied legal reference is not linked from ${routePath}`);
  assert.equal(legalContent[routePath]?.source,reference.url,`Legal source URL mismatch: ${routePath}`);
  assert.ok(html.includes(legalContent[routePath].summary),`Legal summary missing: ${routePath}`);
  const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]));
  for(const match of html.matchAll(/<a\b[^>]*href="#([^"]+)"/g)) assert.ok(ids.has(match[1]),`Broken legal anchor #${match[1]} in ${routePath}`);
}
for(const item of navigation){
  assert.ok(pages.some(page=>page.path===item.href),`Unknown navigation route ${item.href}`);
  for(const group of item.groups) for(const [,href] of group.links) assert.ok(pages.some(page=>page.path===href),`Unknown menu link ${href}`);
}
const tracking=await readFile(path.join(root,'js/tracking.js'),'utf8');
for(const key of ['ltm_source','ltm_category','ltm_typ','gclid','msclkid']) assert.ok(tracking.includes(key),`Tracking parameter missing: ${key}`);
const form=await readFile(path.join(root,'js/forms.js'),'utf8');
assert.ok(form.includes('Demande non transmise'),'Form must not pretend CRM submission succeeded');
assert.ok(!form.includes('fetch('),'No fictional CRM endpoint should be used');
console.log(`Checks passed: ${pages.length} pages (${counts.P1} P1 / ${counts.P2} P2), ${internalLinkCount} internal links, ${navigation.length} navigation entries, and required tracking keys.`);
