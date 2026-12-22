import { validateExport, prepare, combined, overview, layout, connector } from './graph.js';

const $ = selector => document.querySelector(selector);
const ns = 'http://www.w3.org/2000/svg';
const kinds = { theorem: 'Theorem', definition: 'Definition', structure: 'Structure', inductive: 'Inductive type', constructor: 'Constructor', recursor: 'Recursor', axiom: 'Axiom', opaque: 'Opaque declaration', quotient: 'Quotient' };
let model, proofNames, placement, selection, visible, widths, pathSelection = null;
let pinned = new Set(), detail = 0, view = null, downloadURL, loadRevision = 0;
const surface = $('#graph');
const routes = [
  ['Euclid', 'Factorial and a prime factor', ['Nat.infinite_setOfPred_prime', 'Nat.exists_infinite_primes', 'Nat.minFac_prime', 'Nat.dvd_factorial']],
  ['Euler', 'Divergence of prime reciprocals', ['Euler.reciprocals_diverge', 'Euler.harmonic_le_product', 'Euler.factor_le', 'Real.not_summable_natCast_inv']],
  ['Furstenberg', 'Topology of arithmetic progressions', ['Furstenberg.infinite_primes_furstenberg', 'Furstenberg.arithprog_compl_isOpen', 'Furstenberg.Furstenberg_open_infinite', 'Furstenberg.is_basis_arithprog']],
  ['Dirichlet', 'Primes in arithmetic progressions', ['Nat.infinite_setOfPred_prime_and_modEq', 'Nat.infinite_setOfPred_prime_and_eq_mod', 'ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div', 'ArithmeticFunction.vonMangoldt.LSeries_residueClass_lower_bound']]
];
const ideas = [
  ['A prime factor of ', String.raw`n!+1`, ' must exceed ', 'n', '. Every prime up to ', 'n', ' already divides ', 'n!', '.'],
  ['If ', String.raw`\sum_p 1/p`, ' converged, the Euler product would bound every partial sum of the divergent harmonic series ', String.raw`\sum_{n\ge 1}1/n`, '.'],
  ['Each set of multiples ', String.raw`p\mathbb Z`, ' is closed. With finitely many primes, their union would have open complement ', String.raw`\{-1,1\}`, '. Yet every nonempty open set contains an infinite progression.'],
  ['Dirichlet characters let us isolate a single residue class. Even among numbers of the form ', '4n+1', ', infinitely many are prime.']
];
function showIdea(side, index) {
  const paragraph = side ? $('#idea-b') : $('#idea-a');
  paragraph.replaceChildren(...ideas[index].map((part, i) => {
    if (i % 2 === 0) return part;
    const formula = document.createElement('span');
    globalThis.katex.render(part, formula);
    return formula;
  }));
}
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
  if (root >= 0) return proofNames[root];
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
  return model.shared.has(id) ? 'Used by both proofs' : proofNames[model.sides[0].has(id) ? 0 : 1] + ' only';
}
function category(id) {
  return model.shared.has(id) ? 'shared' : model.sides[0].has(id) ? 'left-only' : 'right-only';
}
function inspect(id) {
  const node = model.nodes.get(id);
  selection = id;
  $('#inspector').scrollTop = 0;
  $('#node-kind').textContent = kinds[node.kind];
  $('#inspector-title').textContent = id;
  $('#membership').textContent = membership(id);
  $('#membership').className = category(id);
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
  $('#inspector').scrollTop = $('#path-inspector').offsetTop - $('#inspector').offsetTop;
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
function renderGraph(edges) {
  const svg = svgElement('svg', { role: 'group', 'aria-label': proofNames.join(' and ') + ' dependencies' });
  const defs = svgElement('defs');
  for (const key of ['left-only', 'shared', 'right-only']) {
    const marker = svgElement('marker', { id: 'arrow-' + key, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' });
    marker.append(svgElement('path', { d: 'M 0 0 L 10 5 L 0 10 z', class: key }));
    defs.append(marker);
  }
  svg.append(defs);
  for (const edge of edges) {
    const key = category(edge.from);
    const from = placement.positions.get(edge.from), to = placement.positions.get(edge.to);
    const a = { x: to.x, y: to.y + 27 }, b = { x: from.x, y: from.y - 27 };
    const { d, label } = connector(a, b, placement.positions, widths);
    const group = svgElement('g', { class: 'edge-group ' + key, 'data-from': edge.from, 'data-to': edge.to });
    const hidden = edge.path.length - 2;
    const tooltip = (hidden ? 'Path through ' + hidden + ' hidden declarations' : edge.type === 'type' ? 'Occurs in the declaration type' : 'Occurs in the proof or definition') + '\n' + edge.path.join(' → ');
    group.append(svgElement('title', {}, tooltip));
    group.append(svgElement('path', { d, class: 'edge ' + edge.type, 'marker-end': 'url(#arrow-' + key + ')' }));
    const hit = svgElement('path', { d, class: 'edge-hit', tabindex: 0, role: 'button', 'aria-label': tooltip });
    hit.addEventListener('click', () => inspectPath(edge));
    hit.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); inspectPath(edge); } });
    group.append(hit);
    if (hidden) group.append(svgElement('text', { x: label.x + 4, y: label.y, class: 'edge-label' }, '+' + hidden));
    svg.append(group);
  }
  for (const id of visible) {
    const node = model.nodes.get(id), pos = placement.positions.get(id);
    const root = model.roots.includes(id);
    const group = svgElement('g', { class: 'node ' + category(id) + ' ' + node.kind + (root ? ' root' : ''), transform: 'translate(' + pos.x + ' ' + pos.y + ')', tabindex: 0, role: 'button', 'aria-label': kinds[node.kind] + ' ' + id + '. ' + membership(id), 'data-id': id });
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
  surface.replaceChildren(svg);
  $('#count').textContent = format(visible.size) + ' of ' + format(model.all.size) + ' declarations shown';
}
function applyView() {
  if (!view) return;
  const width = surface.clientWidth / view.scale, height = surface.clientHeight / view.scale;
  surface.querySelector('svg').setAttribute('viewBox', [view.x - width / 2, view.y - height / 2, width, height].join(' '));
}
function fit() {
  if (!placement) return;
  view = {
    x: placement.width / 2, y: placement.height / 2,
    scale: Math.min(1.35, surface.clientWidth / placement.width, surface.clientHeight / placement.height)
  };
  applyView();
}
function rebuild(refit = true) {
  const budgets = [8, 28, 200];
  visible = new Set([...model.roots, ...pinned]);
  if (primePair) {
    visible.add('Nat.minFac_prime');
    for (const i of primePair) for (const id of routes[i][2]) if (model.all.has(id)) visible.add(id);
  }
  for (const id of model.ranking) {
    if (primePair && detail === 0) break;
    if (visible.size >= budgets[detail]) break;
    visible.add(id);
  }
  const edges = combined(model, visible, visible.size < model.all.size);
  widths = new Map([...visible].map(id => {
    const label = nodeLabel(id);
    return [id, Math.max(90, label.length * 6.5 + 24, kinds[model.nodes.get(id).kind].length * 6 + 29)];
  }));
  placement = layout(visible, edges, model.roots, widths, model.sides);
  renderGraph(edges);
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
  const next = view.scale > 2.1 ? 2 : view.scale > 1.4 ? 1 : 0;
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
{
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
new ResizeObserver(() => { if (model) fit(); }).observe(surface);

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
  document.querySelectorAll('.examples a').forEach(a => {
    if (a.dataset.example === (pair ? 'primes' : demo ? 'addition' : '')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  pinned = new Set(); detail = 0; selection = null; pathSelection = null; view = null;
  $('#path-inspector').hidden = true;
  $('#uploaded').hidden = Boolean(pair || demo);
  $('#proposition').textContent = model.nodes.get(model.roots[0]).statement;
  proofNames = pair ? pair.map(i => routes[i][0]) : demo ? ['Library', 'Induction'] : ['First proof', 'Second proof'];
  if (pair) pair.forEach((index, side) => showIdea(side, index));
  const exclusive = model.sides.map(side => format(side.size - model.shared.size));
  $('.left-key').textContent = proofNames[0] + ' only · ' + exclusive[0];
  $('.shared-key').textContent = 'Both proofs · ' + format(model.shared.size);
  $('.right-key').textContent = proofNames[1] + ' only · ' + exclusive[1];
  $('#summary').textContent = proofNames.map((name, i) => name + ' uses ' + format(model.sides[i].size) + ' declarations').join(' · ');
  $('#corpus').textContent = 'Importance measured across ' + format(model.corpus.declarations) + ' declarations and ' + format(model.corpus.edges) + ' references in the environment importing ' + model.corpus.label + ' · Lean ' + model.leanVersion + '.';
  if (downloadURL) URL.revokeObjectURL(downloadURL);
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
    routes.forEach(([label, method], index) => {
      const option = new Option(label, index);
      option.title = method;
      select.add(option);
    });
    select.addEventListener('change', () => {
      const pair = selectors.map(s => Number(s.value));
      if (pair[0] === pair[1]) pair[1 - i] = primePair[i];
      choose(pair);
    });
  });
  choose([0, 2]);
}
const primes = new URLSearchParams(location.search).get('example') !== 'addition';
for (const formula of document.querySelectorAll('[data-tex]')) {
  globalThis.katex.render(formula.dataset.tex, formula);
}
const current = primes ? 'primes' : 'addition';
$('[data-example="' + current + '"]').setAttribute('aria-current', 'page');
$('#status').textContent = primes ? 'Loading four proofs of the infinitude of primes…' : 'Loading two proofs of commutativity…';
(primes ? loadPrimes() : fetch('comparison.json').then(response => { if (!response.ok) throw Error('The comparison could not load.'); return response.json(); }).then(data => { if (!loadRevision) show(data, true); })).catch(error => {
  if (loadRevision) return;
  $('#status').textContent = error.message; $('#status').classList.add('error');
});
