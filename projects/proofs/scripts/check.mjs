import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { validateExport, prepare, project, layout, closure, overview, combined, connector } from '../public/graph.js';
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
function checkCombined(pair, visible) {
  const edges = combined(pair, visible);
  assert.equal(new Set(edges.map(e => JSON.stringify([e.from, e.to]))).size, edges.length);
  const widths = new Map([...visible].map(id => [id, 165]));
  const chart = layout(visible, edges, pair.roots, widths, pair.sides);
  assert.equal(chart.positions.size, visible.size);
  const occupied = new Set();
  for (const {x, y} of chart.positions.values()) {
    const slot = [x, y].join(',');
    assert(!occupied.has(slot));
    occupied.add(slot);
  }
  for (const edge of edges) {
    for (let i = 1; i < edge.path.length; i++) assert(pair.nodes.get(edge.path[i-1]).uses.includes(edge.path[i]));
    const a = chart.positions.get(edge.to), b = chart.positions.get(edge.from);
    const line = connector({ x: a.x, y: a.y + 27 }, { x: b.x, y: b.y - 27 }, chart.positions, widths);
    assert(!line.d.includes('NaN'));
  }
  for (const [i, rootId] of pair.roots.entries()) {
    const reached = new Set([rootId]);
    for (const id of reached) for (const edge of edges) if (edge.from === id) reached.add(edge.to);
    assert.deepEqual(reached, new Set([...visible].filter(id => pair.sides[i].has(id))));
  }
}
checkCombined(model, selected);
const projections = [0, 1].map(side => project(model, side, selected));
const drawing = layout(selected, projections.flatMap(g => g.edges), model.roots);
for (const p of drawing.positions.values()) assert(Number.isFinite(p.x) && Number.isFinite(p.y));
const cyclic = layout(new Set(['a', 'b']), [{from:'a', to:'b'}, {from:'b', to:'a'}], ['a', 'b']);
assert.equal(cyclic.positions.get('a').y, cyclic.positions.get('b').y);
for (const bad of [{ ...data, sameProposition: false }, { ...data, roots: [data.roots[0], data.roots[0]] }, { ...data, nodes: data.nodes.slice(2) }]) assert.throws(() => validateExport(bad));
const html = readFileSync(path.join(root, 'dist/index.html'), 'utf8');
for (const asset of ['comparison.json', 'ExportProofs.lean', 'Comparison.lean', 'app.js', 'graph.js', 'style.css']) readFileSync(path.join(root, 'dist', asset));
assert(html.includes('Load Lean export'));
assert(html.includes('data-example="addition"') && html.includes('data-example="primes"'));
assert.equal(html.match(/class="graph"/g).length, 1);
assert(!html.includes('http://'));
console.log('Validated proof closures, shared declarations, real hidden paths, cycles, import rejection, and published assets.');

const primes = JSON.parse(gunzipSync(readFileSync(path.join(root, 'dist/primes.json.gz'))));
const proofFiles = ['Primes', 'Euler', 'Furstenberg'].map(name => readFileSync(path.join(root, 'dist', name + '.lean'), 'utf8'));
assert.equal(primes.sourceSha256, createHash('sha256').update(proofFiles.join('\n')).digest('hex'));
const roots = primes.roots;
assert.deepEqual(roots, ['PrimeProofs.euclid', 'PrimeProofs.euler', 'PrimeProofs.furstenberg', 'PrimeProofs.dirichlet']);
const { nodes } = validateExport({ ...primes, roots: roots.slice(0, 2) }, 250000);
const traces = roots.map(id => closure(nodes, id));
assert.equal(new Set(roots.map(id => nodes.get(id).statement)).size, 1);
assert.deepEqual(traces.map(s => s.size), [4150, 18673, 6138, 66809]);
assert.equal(new Set(traces.flatMap(s => [...s])).size, nodes.size);
assert.deepEqual(traces.map(s => s.has('Nat.exists_infinite_primes')), [true, false, false, true]);
assert(traces[1].has('EulerProduct.summable_and_hasSum_smoothNumbers_prod_primesBelow_geometric'));
assert(traces[1].has('Real.not_summable_natCast_inv'));
assert(!traces[1].has('not_summable_one_div_on_primes'));
assert(traces[2].has('Furstenberg.is_basis_arithprog'));
assert(traces[3].has('Nat.infinite_setOfPred_prime_and_modEq'));
const pathToEuclid = overview({ nodes, roots }, 3, new Set(['Nat.exists_infinite_primes'])).edges[0].path;
assert.equal(pathToEuclid[0], roots[3]);
assert.equal(pathToEuclid.at(-2), "Nat.mem_factoredNumbers'");
for (let i = 1; i < pathToEuclid.length; i++) assert(nodes.get(pathToEuclid[i - 1]).uses.includes(pathToEuclid[i]));
console.log('Verified four prime proofs, full dependency counts and the Dirichlet path to Euclid.');

for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
  const pair = { nodes, roots: [roots[i], roots[j]], sides: [traces[i], traces[j]] };
  const steps = new Set([...pair.roots, 'Nat.minFac_prime', 'Nat.Prime', 'Set.Infinite']);
  for (const id of pair.roots) for (const dep of nodes.get(id).uses) steps.add(dep);
  checkCombined(pair, steps);
}
console.log('Checked single-graph placement, deduplication and reachability across all proof pairs.');
