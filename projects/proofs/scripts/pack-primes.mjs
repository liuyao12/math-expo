import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { closure, validateExport } from '../public/graph.js';

const data = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const roots = data.roots;
if (roots.length !== 4) throw Error('Expected four prime proofs.');
const sources = ['Primes', 'Euler', 'Furstenberg'].map(name => readFileSync(new URL('../lean/' + name + '.lean', import.meta.url), 'utf8'));
data.sourceSha256 = createHash('sha256').update(sources.join('\n')).digest('hex');
data.mathlib = '0df444a360eaa60ab8c11dca51a86af692955474';
for (const root of roots) {
  const name = root.split('.')[1];
  const node = data.nodes.find(n => n.id === root);
  node.source = 'theorem ' + name + ' ' + sources[0].split('theorem ' + name + ' ')[1].split('\n\n')[0];
}
const bytes = gzipSync(JSON.stringify(data), { level: 9 });
const { nodes } = validateExport({ ...data, roots: roots.slice(0, 2) }, Infinity);
const sides = roots.map(root => closure(nodes, root));
console.log(data.corpus, nodes.size, bytes.length);
for (const [i, side] of sides.entries()) {
  console.log(roots[i], side.size, [...side].reduce((n, id) => n + nodes.get(id).uses.length, 0),
    sides.map(s => [...s].filter(x => side.has(x)).length));
  console.log('Axioms', [...side].filter(x => nodes.get(x).kind === 'axiom'));
  const target = 'Nat.exists_infinite_primes';
  if (side.has(target)) {
    const parent = new Map([[roots[i], null]]);
    for (const id of parent.keys()) {
      if (id === target) break;
      for (const dep of nodes.get(id).uses) if (!parent.has(dep)) parent.set(dep, id);
    }
    const path = [];
    for (let x = target; x; x = parent.get(x)) path.unshift(x);
    console.log(path.join(' -> '));
  }
}
console.log('All four', [...sides[0]].filter(id => sides.every(side => side.has(id))).length);
writeFileSync(new URL('../public/primes.json.gz', import.meta.url), bytes);
