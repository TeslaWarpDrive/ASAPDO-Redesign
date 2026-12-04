// Renders every route to static HTML in builds/c-front-porch/, with relative asset paths.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(src, '..');
const client = path.join(src, 'dist/client');
const { render, routes } = await import(pathToFileURL(path.join(src, 'dist/server/entry-server.js')).href);
const template = fs.readFileSync(path.join(client, 'index.html'), 'utf8');

// clean previous output (everything in builds/c-front-porch except _source)
for (const f of fs.readdirSync(out)) if (f !== '_source') fs.rmSync(path.join(out, f), { recursive: true, force: true });
for (const f of fs.readdirSync(client)) if (f !== 'index.html') fs.cpSync(path.join(client, f), path.join(out, f), { recursive: true });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const r of routes) {
  const depth = r.path.split('/').filter(Boolean).length;
  const rel = depth ? '../'.repeat(depth) : './';
  const title = r.title ? `${r.title} | ASAP Personnel` : 'ASAP Personnel | Right People, Right Now';
  const head = `<title>${esc(title)}</title>\n<meta name="description" content="${esc(r.desc)}">\n<link rel="icon" href="${rel}img/favicon.png">`;
  const html = template
    .replace('<!--head-->', head)
    .replace('<!--path-->', r.path)
    .replace('<!--app-->', render(r.path))
    .replaceAll('"./assets/', `"${rel}assets/`);
  const dir = path.join(out, r.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote', path.relative(out, path.join(dir, 'index.html')));
}
