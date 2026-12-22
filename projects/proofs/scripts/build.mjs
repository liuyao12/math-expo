import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(path.join(root, 'public'), dist, { recursive: true });
cpSync(path.join(root, 'scripts/ExportProofs.lean'), path.join(dist, 'ExportProofs.lean'));
for (const name of ['Comparison', 'Primes', 'Euler', 'Furstenberg']) {
  cpSync(path.join(root, 'lean', name + '.lean'), path.join(dist, name + '.lean'));
}
// A single version applies to the browser modules and stylesheet.
const { createHash } = await import('node:crypto');
const hash = createHash('sha256');
for (const name of ['app.js', 'graph.js', 'style.css']) hash.update(readFileSync(path.join(dist, name)));
const version = hash.digest('hex').slice(0, 12);
let html = readFileSync(path.join(dist, 'index.html'), 'utf8');
html = html.replace('href="style.css"', 'href="style.css?v=' + version + '"').replace('src="app.js"', 'src="app.js?v=' + version + '"');
writeFileSync(path.join(dist, 'index.html'), html);
const app = readFileSync(path.join(dist, 'app.js'), 'utf8').replace("from './graph.js'", "from './graph.js?v=" + version + "'");
writeFileSync(path.join(dist, 'app.js'), app);
console.log('Built Proofs with a checked Lean dependency comparison.');
