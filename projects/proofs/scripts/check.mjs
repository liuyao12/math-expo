import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { validateExport, prepare, project, layout } from '../public/graph.js';
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(readFileSync(path.join(root, 'public/comparison.json'), 'utf8'));
const model = prepare(validateExport(data));
const source = readFileSync(path.join(root, 'lean/Comparison.lean'), 'utf8');
assert.equal(data.sourceSha256, createHash('sha256').update(source).digest('hex'));
assert.equal(model.nodes.get(model.roots[0]).statement, model.nodes.get(model.roots[1]).statement);
assert(model.corpus.declarations > model.all.size);
assert(model.nodes.get(model.roots[0]).valueUses.includes('Nat.add_comm'));
assert(model.nodes.get(model.roots[1]).valueUses.includes('Nat.recAux'));
assert(model.nodes.get('HAdd').kind === 'structure');
assert(model.nodes.get('HAdd').members.some(([name]) => name === 'HAdd.hAdd'));
assert(model.nodes.get('Nat').members.some(([name]) => name === 'Nat.succ'));
assert(!model.nodes.has('sorryAx'));
const selected = new Set([...model.roots, ...model.ranking.slice(0, 12)]);
let projectedPaths = 0;
for (const side of [0, 1]) {
  const graph = project(model, side, selected);
  for (const edge of graph.edges) {
    assert(graph.visible.has(edge.from) && graph.visible.has(edge.to));
    assert.deepEqual([edge.path[0], edge.path.at(-1)], [edge.from, edge.to]);
    for (let i = 1; i < edge.path.length; i++) assert(model.nodes.get(edge.path[i - 1]).uses.includes(edge.path[i]));
    if (edge.path.length > 2) projectedPaths++;
  }
  const full = project(model, side, model.all);
  assert(full.edges.every(edge => edge.path.length === 2));
  assert.equal(full.edges.length, [...model.sides[side]].reduce((n, id) => n + model.nodes.get(id).uses.length, 0));
}
assert(projectedPaths > 0);
const projections = [0, 1].map(side => project(model, side, selected));
const drawing = layout(selected, projections.flatMap(g => g.edges), model.roots);
for (const p of drawing.positions.values()) assert(Number.isFinite(p.x) && Number.isFinite(p.y));
const cyclic = layout(new Set(['a', 'b']), [{from:'a', to:'b'}, {from:'b', to:'a'}], ['a', 'b']);
assert.equal(cyclic.positions.get('a').y, cyclic.positions.get('b').y);
for (const bad of [{ ...data, sameProposition: false }, { ...data, roots: [data.roots[0], data.roots[0]] }, { ...data, nodes: data.nodes.slice(2) }]) assert.throws(() => validateExport(bad));
const html = readFileSync(path.join(root, 'dist/index.html'), 'utf8');
for (const asset of ['comparison.json', 'ExportProofs.lean', 'Comparison.lean', 'app.js', 'graph.js', 'style.css']) readFileSync(path.join(root, 'dist', asset));
assert(html.includes('Load Lean export'));
assert(!html.includes('http://'));
console.log('Validated proof closures, shared declarations, real hidden paths, cycles, import rejection, and published assets.');
