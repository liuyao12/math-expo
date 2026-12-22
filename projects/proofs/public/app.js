import { validateExport, prepare, project, overview, layout } from './graph.js';

const $ = selector => document.querySelector(selector);
const ns = 'http://www.w3.org/2000/svg';
const kinds = { theorem: 'Theorem', definition: 'Definition', structure: 'Structure', inductive: 'Inductive type', constructor: 'Constructor', recursor: 'Recursor', axiom: 'Axiom', opaque: 'Opaque declaration', quotient: 'Quotient' };
let model, graphs, placement, selection, visible, widths, pathSelection = null;
let pinned = new Set(), detail = 0, view = null, downloadURL, loadRevision = 0;
const surfaces = [$('#graph-a'), $('#graph-b')];
const routes = [
  ['Euclid', 'Factorial and a prime factor', ['Nat.infinite_setOfPred_prime', 'Nat.exists_infinite_primes', 'Nat.minFac_prime', 'Nat.dvd_factorial']],
  ['Euler', 'Divergence of prime reciprocals', ['Euler.reciprocals_diverge', 'Euler.harmonic_le_product', 'Euler.factor_le', 'Real.not_summable_natCast_inv']],
  ['Furstenberg', 'Topology of arithmetic progressions', ['Furstenberg.infinite_primes_furstenberg', 'Furstenberg.arithprog_compl_isOpen', 'Furstenberg.Furstenberg_open_infinite', 'Furstenberg.is_basis_arithprog']],
  ['Dirichlet', 'Primes in arithmetic progressions', ['Nat.infinite_setOfPred_prime_and_modEq', 'Nat.infinite_setOfPred_prime_and_eq_mod', 'ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div', 'ArithmeticFunction.vonMangoldt.LSeries_residueClass_lower_bound']]
];
const labels = new Map([
  ['Nat.infinite_setOfPred_prime', 'Infinite set of primes'], ['Nat.exists_infinite_primes', 'Primes above any bound'],
  ['Nat.minFac_prime', 'Least factor is prime'], ['Nat.dvd_factorial', 'Divisors of a factorial'],
  ['Euler.reciprocals_diverge', 'Prime reciprocal series'], ['Euler.harmonic_le_product', 'Finite Euler product'],
  ['Euler.factor_le', 'Bound on each factor'], ['Real.not_summable_natCast_inv', 'Harmonic series'],
  ['Furstenberg.infinite_primes_furstenberg', 'Infinitely many primes'],
  ['Furstenberg.arithprog_compl_isOpen', 'Progressions are closed'],
  ['Furstenberg.Furstenberg_open_infinite', 'Nonempty opens are infinite'],
  ['Furstenberg.is_basis_arithprog', 'Basis of progressions'],
  ['Nat.infinite_setOfPred_prime_and_modEq', 'Primes in progressions'],
  ['Nat.infinite_setOfPred_prime_and_eq_mod', 'Primes in unit classes'],
  ['ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div', 'Weighted prime series'],
  ['ArithmeticFunction.vonMangoldt.LSeries_residueClass_lower_bound', 'Lower bound for L-series']
]);
const selectors = [$('#route-a'), $('#route-b')];
let primeData, primePair;
function nodeLabel(id) {
  const root = model.roots.indexOf(id);
  if (root >= 0) return primePair ? routes[primePair[root]][0] : root ? 'Second proof' : 'First proof';
  return labels.get(id) || (id.length > 23 ? '…' + id.slice(-22) : id);
}
const format = n => n.toLocaleString('en');

function svgElement(tag, attributes = {}, text) {
  const element = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (text !== undefined) element.textContent = text;
  return element;
}
function button(text, action) {
  const element = document.createElement('button');
  element.type = 'button'; element.textContent = text; element.addEventListener('click', action);
  return element;
}
function membership(id) {
  return model.shared.has(id) ? 'Used by both proofs' : model.sides[0].has(id) ? 'Used by the first proof' : 'Used by the second proof';
}
function inspect(id) {
  const node = model.nodes.get(id);
  selection = id;
  $('#inspector').scrollTop = 0;
  $('#node-kind').textContent = kinds[node.kind];
  $('#inspector-title').textContent = id;
  $('#membership').textContent = membership(id);
  $('#module').textContent = 'Module ' + node.module;
  $('#statement').textContent = node.statement;
  $('#members').textContent = (node.members || []).map(([name, type]) => name + ' : ' + type).join('\n\n');
  $('#structure-members').hidden = !node.members?.length;
  $('#expression').textContent = node.expression || '';
  $('#proof-expression').hidden = node.expression === null;
  $('#source').textContent = node.source || '';
  $('#authored-source').hidden = !node.source;
  $('#importance').textContent = format(node.references) + ' declarations in the loaded environment refer directly to this node.';
  $('#dependencies').replaceChildren(...node.uses.map(dep => button(dep, () => reveal(dep))));
  for (const element of document.querySelectorAll('.node')) element.classList.toggle('selected', element.dataset.id === id);
}
function reveal(id) {
  if (!model.all.has(id)) return;
  const changed = !visible.has(id);
  pinned.add(id);
  if (changed) rebuild(false);
  inspect(id);
  const pos = placement.positions.get(id);
  view.x = pos.x; view.y = pos.y;
  applyView();
}
function inspectPath(edge) {
  pathSelection = edge.path;
  inspect(edge.from);
  $('#path-inspector').hidden = false;
  $('#path-nodes').replaceChildren(...edge.path.map(id => {
    const li = document.createElement('li'); li.append(button(id, () => reveal(id))); return li;
  }));
}
$('#trace-euclid').addEventListener('click', () => {
  const from = 'PrimeProofs.dirichlet', to = 'Nat.exists_infinite_primes';
  const graph = overview(model, model.roots.indexOf(from), new Set([from, to]));
  inspectPath(graph.edges[0]);
  $('#path-inspector').scrollIntoView({ block: 'nearest' });
});
$('#expand-path').addEventListener('click', () => {
  for (const id of pathSelection || []) pinned.add(id);
  rebuild(true);
});
function renderGraph(side) {
  const { visible: ids, edges } = graphs[side];
  const svg = svgElement('svg', { role: 'group', 'aria-label': side ? 'Second proof dependencies' : 'First proof dependencies' });
  const defs = svgElement('defs');
  const marker = svgElement('marker', { id: 'arrow-' + side, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
  marker.append(svgElement('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: '#8d9b8a' })); defs.append(marker); svg.append(defs);
  for (const edge of edges) {
    const from = placement.positions.get(edge.from), to = placement.positions.get(edge.to);
    const a = { x: to.x, y: to.y + 27 }, b = { x: from.x, y: from.y - 27 };
    const middle = (a.y + b.y) / 2;
    const d = 'M' + a.x + ',' + a.y + ' C' + a.x + ',' + middle + ' ' + b.x + ',' + middle + ' ' + b.x + ',' + b.y;
    const group = svgElement('g', { class: 'edge-group', 'data-from': edge.from, 'data-to': edge.to });
    const hidden = edge.path.length - 2;
    const tooltip = (hidden ? 'Path through ' + hidden + ' hidden declarations' : edge.type === 'type' ? 'Occurs in the declaration type' : 'Occurs in the proof or definition') + '\n' + edge.path.join(' → ');
    group.append(svgElement('title', {}, tooltip));
    group.append(svgElement('path', { d, class: 'edge ' + edge.type, 'marker-end': 'url(#arrow-' + side + ')' }));
    const hit = svgElement('path', { d, class: 'edge-hit', tabindex: 0, role: 'button', 'aria-label': tooltip });
    hit.addEventListener('click', () => inspectPath(edge));
    hit.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); inspectPath(edge); } });
    group.append(hit);
    if (hidden) group.append(svgElement('text', { x: (a.x + b.x) / 2 + 6, y: middle, class: 'edge-label' }, '+' + hidden));
    svg.append(group);
  }
  for (const id of ids) {
    const node = model.nodes.get(id), pos = placement.positions.get(id);
    const category = model.shared.has(id) ? 'shared' : side ? 'right-only' : 'left-only';
    const root = model.roots.includes(id);
    const group = svgElement('g', { class: 'node ' + category + ' ' + node.kind + (root ? ' root' : ''), transform: 'translate(' + pos.x + ' ' + pos.y + ')', tabindex: 0, role: 'button', 'aria-label': kinds[node.kind] + ' ' + id + '. ' + membership(id), 'data-id': id });
    const width = widths.get(id);
    group.append(svgElement('rect', { x: -width / 2, y: -27, width, height: 54, rx: 4 }));
    group.append(svgElement('title', {}, id + '\n' + node.statement));
    group.append(svgElement('text', { x: -width / 2 + 12, y: -9, class: 'node-kind' }, root ? 'Proof' : kinds[node.kind]));
    const label = nodeLabel(id);
    group.append(svgElement('text', { x: -width / 2 + 12, y: 12 }, label));
    const choose = () => { pathSelection = null; $('#path-inspector').hidden = true; inspect(id); };
    group.addEventListener('click', choose);
    group.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); } });
    svg.append(group);
  }
  surfaces[side].replaceChildren(svg);
  $('#count-' + (side ? 'b' : 'a')).textContent = ids.size + ' / ' + model.sides[side].size + ' nodes';
}
function applyView() {
  if (!view) return;
  surfaces.forEach(surface => {
    const svg = surface.querySelector('svg');
    const width = surface.clientWidth / view.scale, height = surface.clientHeight / view.scale;
    svg.setAttribute('viewBox', [view.x - width / 2, view.y - height / 2, width, height].join(' '));
  });
}
function fit() {
  view = {
    x: placement.width / 2, y: placement.height / 2,
    scale: Math.min(...surfaces.map(surface => Math.min(surface.clientWidth / (placement.width + 30), surface.clientHeight / (placement.height + 30))))
  };
  applyView();
}
function rebuild(refit = true) {
  const budgets = [12, 28, 200];
  visible = new Set([...model.roots, ...pinned]);
  if (primePair) {
    for (const i of primePair) for (const id of routes[i][2]) if (model.all.has(id)) visible.add(id);
  }
  for (const id of model.ranking) {
    if (primePair && detail === 0) break;
    if (visible.size >= budgets[detail]) break;
    visible.add(id);
  }
  graphs = [0, 1].map(side => (primePair ? overview : project)(model, side, visible));
  widths = new Map([...visible].map(id => {
    const label = nodeLabel(id);
    return [id, Math.max(90, label.length * 6.5 + 24, kinds[model.nodes.get(id).kind].length * 5 + 24)];
  }));
  placement = layout(visible, graphs.flatMap(graph => graph.edges), model.roots, widths, primePair && model.sides);
  graphs.forEach((_, side) => renderGraph(side));
  $('#detail').value = detail;
  $('#detail-label').textContent = ['Overview', 'More detail', model.all.size <= 200 ? 'All nodes' : 'Fine detail'][detail];
  if (refit || !view) fit(); else applyView();
  if (selection) inspect(selection);
  $('#path-inspector').hidden = pathSelection === null;
}
$('#detail').addEventListener('input', event => { detail = Number(event.target.value); pinned = new Set(selection ? [selection] : []); rebuild(); });
$('#fit').addEventListener('click', fit);
function zoomBy(factor) {
  if (!model) return;
  view.scale = Math.max(.025, Math.min(3, view.scale * factor));
  const next = primePair ? (view.scale > 2 ? 2 : view.scale > 1.25 ? 1 : 0)
    : view.scale > .65 ? 2 : view.scale > .3 ? 1 : 0;
  if (next !== detail) {
    if (selection) pinned.add(selection);
    detail = next; rebuild(false);
    const pos = placement.positions.get(selection || model.roots[0]);
    view.x = pos.x; view.y = pos.y;
  }
  applyView();
}
$('#zoom-in').addEventListener('click', () => zoomBy(1.5));
$('#zoom-out').addEventListener('click', () => zoomBy(1 / 1.5));
for (const surface of surfaces) {
  let drag;
  surface.addEventListener('wheel', event => {
    if (!model) return;
    event.preventDefault();
    zoomBy(Math.exp(-event.deltaY * .002));
  }, { passive: false });
  surface.addEventListener('pointerdown', event => {
    if (!view || event.target.closest('.node,.edge-hit') || event.button !== 0) return;
    surface.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: { ...view } };
    surface.classList.add('dragging');
  });
  surface.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    view.x = drag.origin.x - (event.clientX - drag.x) / view.scale;
    view.y = drag.origin.y - (event.clientY - drag.y) / view.scale;
    applyView();
  });
  const stop = () => { drag = null; surface.classList.remove('dragging'); };
  surface.addEventListener('pointerup', stop); surface.addEventListener('pointercancel', stop); surface.addEventListener('lostpointercapture', stop);
}
new ResizeObserver(() => { if (model) fit(); }).observe($('.graphs'));

$('#search').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase(), results = $('#search-results');
  results.replaceChildren(); results.hidden = !query;
  if (!query || !model) return;
  const matches = [];
  for (const id of model.all) {
    if (id.toLowerCase() === query) { matches.unshift(id); break; }
    if (matches.length < 15 && (id.toLowerCase().includes(query) || model.nodes.get(id).statement.toLowerCase().includes(query))) matches.push(id);
  }
  if (!matches.length) results.textContent = 'No matching declaration in these proofs.';
  for (const id of matches) results.append(button(id, () => { reveal(id); results.hidden = true; event.target.value = ''; }));
});
document.addEventListener('pointerdown', event => { if (!event.target.closest('.toolbar')) $('#search-results').hidden = true; });
$('#search').addEventListener('keydown', event => {
  if (event.key === 'Escape') $('#search-results').hidden = true;
  if (event.key === 'ArrowDown') { event.preventDefault(); $('#search-results button')?.focus(); }
});

function show(data, demo = false, pair = null) {
  model = prepare(pair ? data : validateExport(data));
  primePair = pair;
  $('#reuse').hidden = !pair?.includes(3);
  $('#inspector').scrollTop = 0;
  $('#routes').hidden = $('#prime-sources').hidden = !pair;
  $('#search').value = '';
  $('#search-results').hidden = true;
  document.querySelectorAll('.examples a').forEach((a, i) => {
    if ((pair && i === 1) || (demo && i === 0)) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  pinned = new Set(); detail = 0; selection = null; pathSelection = null; view = null;
  $('#path-inspector').hidden = true;
  $('#comparison-title').textContent = pair ? 'Infinitude of primes' : demo ? 'Commutativity of addition' : 'Two proofs of the same proposition';
  $('#proposition').replaceChildren();
  if (demo || pair) {
    const tex = pair ? String.raw`\#\{p\in\mathbb N \mid p\text{ is prime}\}=\infty` : $('#proposition').dataset.tex;
    globalThis.katex.render(tex, $('#proposition'), { throwOnError: true });
  } else {
    const code = document.createElement('code'); code.textContent = model.nodes.get(model.roots[0]).statement; $('#proposition').append(code);
  }
  model.roots.forEach((id, side) => {
    $('#root-' + (side ? 'b' : 'a')).textContent = pair ? routes[pair[side]][1] : id;
    $('#proof-' + (side ? 'b' : 'a')).textContent = pair ? routes[pair[side]][0] : demo ? side ? 'By induction' : 'Using the library' : id.split('.').at(-1);
  });
  $('#summary').textContent = format(model.shared.size) + ' shared declarations · ' + format(model.sides[0].size - model.shared.size) + ' first proof only · ' + format(model.sides[1].size - model.shared.size) + ' second proof only';
  $('#corpus').textContent = 'Importance measured across ' + format(model.corpus.declarations) + ' declarations and ' + format(model.corpus.edges) + ' references in the environment importing ' + model.corpus.label + ' · Lean ' + model.leanVersion + '.';
  if (downloadURL) URL.revokeObjectURL(downloadURL);
  $('#overlap').textContent = format(model.shared.size) + ' shared declarations';
  $('#download').textContent = pair ? 'Download all four traces (.json.gz)' : 'Download this comparison';
  downloadURL = pair ? null : URL.createObjectURL(new Blob([JSON.stringify(data, (key, value) => key === 'uses' ? undefined : value, 2)], { type: 'application/json' }));
  $('#download').href = downloadURL || 'primes.json.gz';
  $('#status').hidden = true; $('#status').classList.remove('error'); $('#comparison').hidden = false;
  rebuild(); inspect(model.roots[0]);
}
$('#import').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  const revision = ++loadRevision;
  try {
    if (file.size > 20 * 1024 * 1024) throw Error('Choose an export smaller than 20 MB.');
    const data = JSON.parse(await file.text());
    if (revision !== loadRevision) return;
    validateExport(data);
    show(data);
  } catch (error) {
    if (revision !== loadRevision) return;
    $('#status').textContent = error.message; $('#status').hidden = false; $('#status').classList.add('error');
  }
  event.target.value = '';
});
const help = $('#help');
$('#open-help').addEventListener('click', () => help.showModal());
$('#close-help').addEventListener('click', () => help.close());
async function loadPrimes() {
  const response = await fetch('primes.json.gz');
  if (!response.ok) throw Error('The prime dependency data could not load.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const blob = new Blob([bytes]);
  const data = await new Response(bytes[0] === 31 ? blob.stream().pipeThrough(new DecompressionStream('gzip')) : blob).json();
  if (loadRevision) return;
  primeData = { ...validateExport({ ...data, roots: data.roots.slice(0, 2) }, 250000), roots: data.roots };
  const choose = pair => {
    selectors.forEach((select, i) => { select.value = pair[i]; });
    show({ ...primeData, roots: pair.map(i => primeData.roots[i]) }, false, pair);
  };
  selectors.forEach((select, i) => {
    routes.forEach(([label], index) => select.add(new Option(label, index)));
    select.addEventListener('change', () => {
      const pair = selectors.map(s => Number(s.value));
      if (pair[0] === pair[1]) pair[1 - i] = primePair[i];
      choose(pair);
    });
  });
  choose([0, 2]);
}
const primes = new URLSearchParams(location.search).get('example') === 'primes';
(primes ? loadPrimes() : fetch('comparison.json').then(response => { if (!response.ok) throw Error('The comparison could not load.'); return response.json(); }).then(data => { if (!loadRevision) show(data, true); })).catch(error => {
  if (loadRevision) return;
  $('#status').textContent = error.message; $('#status').classList.add('error');
});
