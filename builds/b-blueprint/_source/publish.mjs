// Copy the Vite output up into builds/b-blueprint/ so it is served as plain static files.
import { cpSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..');
for (const f of readdirSync(out)) if (f !== '_source') rmSync(join(out, f), { recursive: true, force: true });
cpSync(join(here, 'dist'), out, { recursive: true });
console.log('published to', out);
