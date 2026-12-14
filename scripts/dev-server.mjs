import { spawnSync } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const build = spawnSync(process.execPath, [path.join(root, 'scripts/build.mjs')], { cwd: root, stdio: 'inherit' });
if (build.status !== 0) process.exit(build.status || 1);
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.webp':'image/webp' };
const server = http.createServer(async (req,res)=>{
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400); res.end('Bad request'); return; }
  let target=path.resolve(dist, `.${pathname}`);
  if (!target.startsWith(dist + path.sep) && target!==dist) { res.writeHead(403); res.end('Forbidden'); return; }
  try {
    let info=await stat(target);
    if(info.isDirectory()){target=path.join(target,'index.html');info=await stat(target);}
    if(!info.isFile()) throw new Error('Not a file');
    res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    createReadStream(target).pipe(res);
  } catch {
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'});
    try { res.end(await readFile(path.join(dist,'404.html'))); }
    catch { res.end('<!doctype html><html lang="fr"><meta charset="utf-8"><title>404 — Comparateur Pro</title><meta name="robots" content="noindex"><body><h1>Page introuvable</h1><p><a href="/">Retour à l’accueil Comparateur Pro</a></p></body></html>'); }
  }
});
const port=Number(process.env.PORT||4173);
server.listen(port,'0.0.0.0',()=>console.log(`Comparateur Pro preview listening on 0.0.0.0:${port}`));
