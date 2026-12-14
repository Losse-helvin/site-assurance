import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../data/pages.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const csv=value=>`"${String(value??'').replaceAll('"','""')}"`;
const rows=[['Chemin hiérarchique','URL proposée','Priorité','Type','URL LP SEA existante','Statut rapprochement','Indexation approuvée'],...pages.map(p=>[p.trail.join(' > '),p.path,p.priority,p.type,p.seaUrl||'',p.matchStatus,p.indexApproved?'oui':'non'])];
await writeFile(path.join(root,'docs/url-mapping.csv'),rows.map(row=>row.map(csv).join(',')).join('\n')+'\n','utf8');
console.log(`Exported ${pages.length} URL mappings to docs/url-mapping.csv`);
