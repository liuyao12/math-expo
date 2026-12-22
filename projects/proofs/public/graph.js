// Edges point from a declaration to the constants occurring in its type or value.
export function validateExport(data) {
  if (data?.schema !== 1 || data.sameProposition !== true || !Array.isArray(data.roots) || data.roots.length !== 2 || data.roots[0] === data.roots[1]) {
    throw Error('Choose an export of two different theorems with matching propositions.');
  }
  if (!Array.isArray(data.nodes) || !data.nodes.length || data.nodes.length > 20000) throw Error('An export must contain between 1 and 20,000 declarations.');
  if (!data.corpus || !Number.isSafeInteger(data.corpus.declarations) || data.corpus.declarations < data.nodes.length || !Number.isSafeInteger(data.corpus.edges) || data.corpus.edges < 0 || typeof data.corpus.label !== 'string' || typeof data.leanVersion !== 'string') throw Error('The export is missing its Lean environment metadata.');
  const kinds = new Set(['theorem', 'definition', 'structure', 'inductive', 'constructor', 'recursor', 'axiom', 'opaque', 'quotient']);
  const nodes = new Map();
  for (const node of data.nodes) {
    if (typeof node.id !== 'string' || !node.id || node.id.length > 1000 || nodes.has(node.id) || !kinds.has(node.kind) || typeof node.statement !== 'string' || typeof node.module !== 'string' || !(node.expression === null || typeof node.expression === 'string') || !Number.isSafeInteger(node.references) || node.references < 0 || !Array.isArray(node.typeUses) || !Array.isArray(node.valueUses) || ![...node.typeUses, ...node.valueUses].every(id => typeof id === 'string')) throw Error('Invalid declaration record.');
    if (node.id === 'sorryAx') throw Error('The export contains an unfinished proof.');
    if (node.members !== undefined && (!Array.isArray(node.members) || !node.members.every(member => Array.isArray(member) && member.length === 2 && member.every(value => typeof value === 'string')))) throw Error('Invalid structure or constructor metadata.');
    nodes.set(node.id, node);
  }
  for (const node of nodes.values()) {
    node.uses = [...new Set([...node.typeUses, ...node.valueUses])];
    if (node.uses.some(id => !nodes.has(id))) throw Error('The export omits a referenced declaration.');
  }
  if (data.roots.some(id => nodes.get(id)?.kind !== 'theorem')) throw Error('Both selected roots must be theorem declarations.');
  return { ...data, nodes };
}

export function closure(nodes, root) {
  const seen = new Set([root]);
  for (const id of seen) for (const dep of nodes.get(id).uses) seen.add(dep);
  return seen;
}

export function prepare(data) {
  const sides = data.roots.map(root => closure(data.nodes, root));
  const all = new Set([...sides[0], ...sides[1]]);
  const shared = new Set([...sides[0]].filter(id => sides[1].has(id)));
  const rootDeps = new Set(data.roots.flatMap(id => data.nodes.get(id).uses));
  const rootProofs = new Set(data.roots.flatMap(id => data.nodes.get(id).valueUses).filter(id => ['theorem', 'recursor'].includes(data.nodes.get(id).kind)));
  const ranking = [...all].sort((a, b) => {
    const priority = id => Math.log1p(data.nodes.get(id).references) + (rootDeps.has(id) ? 4 : 0) + (rootProofs.has(id) ? 12 : 0);
    return priority(b) - priority(a) || a.localeCompare(b);
  });
  return { ...data, sides, all, shared, ranking };
}

// When intermediate nodes are hidden, retain a concrete witness path for each edge.
export function project(model, side, selected) {
  const visible = new Set([...selected].filter(id => model.sides[side].has(id)));
  const edges = [];
  for (const from of visible) {
    const pending = model.nodes.get(from).uses.filter(id => id !== from);
    const parents = new Map([[from, null], ...pending.map(id => [id, from])]);
    for (let i = 0; i < pending.length; i++) {
      const id = pending[i];
      if (visible.has(id)) {
        const path = [];
        for (let cursor = id; cursor !== null; cursor = parents.get(cursor)) path.push(cursor);
        path.reverse();
        const source = model.nodes.get(from);
        const type = path.length > 2 ? 'path' : source.valueUses.includes(id) ? 'value' : 'type';
        edges.push({ from, to: id, path, type });
      } else {
        for (const dep of model.nodes.get(id).uses) {
          if (parents.has(dep)) continue;
          parents.set(dep, id);
          pending.push(dep);
        }
      }
    }
  }
  return { visible, edges };
}

export function layout(ids, edges, roots, widths = new Map()) {
  // Collapse mutual dependencies before assigning levels.
  let next = 0;
  const indexes = new Map(), low = new Map(), stack = [], active = new Set(), groups = [], groupOf = new Map();
  const deps = new Map([...ids].map(id => [id, []]));
  for (const { from, to } of edges) deps.get(from).push(to);
  function visit(id) {
    indexes.set(id, next); low.set(id, next++); stack.push(id); active.add(id);
    for (const dep of deps.get(id)) {
      if (!indexes.has(dep)) { visit(dep); low.set(id, Math.min(low.get(id), low.get(dep))); }
      else if (active.has(dep)) low.set(id, Math.min(low.get(id), indexes.get(dep)));
    }
    if (low.get(id) !== indexes.get(id)) return;
    const group = [];
    let member;
    do { member = stack.pop(); active.delete(member); groupOf.set(member, groups.length); group.push(member); } while (member !== id);
    groups.push(group);
  }
  for (const id of ids) if (!indexes.has(id)) visit(id);
  const heights = new Map();
  function height(index) {
    if (heights.has(index)) return heights.get(index);
    const children = groups[index].flatMap(id => deps.get(id)).map(id => groupOf.get(id)).filter(child => child !== index);
    const value = children.length ? 1 + Math.max(...children.map(height)) : 0;
    heights.set(index, value);
    return value;
  }
  const rows = new Map();
  for (const id of ids) {
    const level = height(groupOf.get(id));
    if (!rows.has(level)) rows.set(level, []);
    rows.get(level).push(id);
  }
  const rowWidth = row => row.reduce((sum, id) => sum + (widths.get(id) || 164) + 26, -26);
  const width = Math.max(320, ...[...rows.values()].map(row => rowWidth(row) + 40));
  const positions = new Map();
  for (const [level, row] of rows) {
    row.sort((a, b) => Number(roots.includes(a)) - Number(roots.includes(b)) || a.localeCompare(b));
    let cursor = (width - rowWidth(row)) / 2;
    for (const id of row) {
      const nodeWidth = widths.get(id) || 164;
      positions.set(id, { x: cursor + nodeWidth / 2, y: 60 + level * 98 });
      cursor += nodeWidth + 26;
    }
  }
  return { positions, width, height: Math.max(...rows.keys()) * 98 + 120 };
}
