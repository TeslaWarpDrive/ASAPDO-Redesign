// Copies dist/ up into builds/d-dispatch/ and makes every root path relative,
// so the site works from any sub-folder (raw.githack, a zip, a file server).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(src, 'dist');
const out = path.resolve(src, '..');
for (const f of fs.readdirSync(out)) if (f !== '_source') fs.rmSync(path.join(out, f), { recursive: true, force: true });
fs.cpSync(dist, out, { recursive: true });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  if (e.name === '_source') return [];
  return e.isDirectory() ? walk(p) : [p];
});
let n = 0;
for (const file of walk(out)) {
  if (file.endsWith('.html')) {
    const depth = path.relative(out, path.dirname(file)).split(path.sep).filter(Boolean).length;
    const rel = depth ? '../'.repeat(depth) : './';
    let h = fs.readFileSync(file, 'utf8');
    h = h.replace(/(href|src|content|action|poster)="\/(?!\/)/g, `$1="${rel}`);
    h = h.replace(/srcset="([^"]+)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${rel}`)}"`);
    h = h.replace(/(import\(|from\s*|import\s*)"\/_astro\//g, `$1"${rel}_astro/`);
    fs.writeFileSync(file, h); n++;
  } else if (file.endsWith('.css') || file.endsWith('.js')) {
    let c = fs.readFileSync(file, 'utf8');
    const c2 = c.replace(/url\(\/_astro\//g, 'url(./').replace(/"\/_astro\//g, '"./');
    if (c2 !== c) fs.writeFileSync(file, c2);
  }
}
console.log(`published ${n} pages to ${path.relative(process.cwd(), out) || '.'}`);
