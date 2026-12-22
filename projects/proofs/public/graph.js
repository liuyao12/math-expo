// Edges point from a declaration to the constants occurring in its type or value.
export function validateExport(data, limit = 20000) {
  if (data?.schema !== 1 || data.sameProposition !== true || !Array.isArray(data.roots) || data.roots.length !== 2 || data.roots[0] === data.roots[1]) {
    throw Error('Choose an export of two different theorems with matching propositions.');
  }
  if (!Array.isArray(data.nodes) || !data.nodes.length || data.nodes.length > limit) throw Error('An export must contain between 1 and 20,000 declarations.');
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
  const scores = new Map([...all].map(id => [id, Math.log1p(data.nodes.get(id).references) + (rootDeps.has(id) ? 4 : 0) + (rootProofs.has(id) ? 12 : 0)]));
  const ranking = [...all].sort((a, b) => {
    return scores.get(b) - scores.get(a) || a.localeCompare(b);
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

export function layout(ids, edges, roots, widths = new Map(), sides = null) {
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
  // Distinct proofs can use the same horizontal slot for their exclusive nodes.
  // A shared node always occupies the same coordinates in both panes.
  const slots = new Map();
  for (const [level, row] of rows) {
    row.sort((a, b) => Number(roots.includes(a)) - Number(roots.includes(b)) || a.localeCompare(b));
    const shared = sides ? row.filter(id => sides.every(side => side.has(id))) : row;
    const columns = shared.map(id => [id]);
    if (sides) {
      const [left, right] = sides.map(side => row.filter(id => side.has(id) && !shared.includes(id)));
      for (let i = 0; i < Math.max(left.length, right.length); i++) columns.push([left[i], right[i]].filter(Boolean));
    }
    slots.set(level, columns.map(ids => ({ ids, width: Math.max(...ids.map(id => widths.get(id) || 164)) })));
  }
  const rowWidth = row => row.reduce((sum, slot) => sum + slot.width + 26, -26);
  const width = Math.max(320, ...[...slots.values()].map(row => rowWidth(row) + 40));
  const positions = new Map();
  for (const [level, row] of slots) {
    let cursor = (width - rowWidth(row)) / 2;
    for (const slot of row) {
      for (const id of slot.ids) positions.set(id, { x: cursor + slot.width / 2, y: 60 + level * 98 });
      cursor += slot.width + 26;
    }
  }
  return { positions, width, height: Math.max(...rows.keys()) * 98 + 120 };
}

// One shortest path per visible prerequisite keeps large Mathlib graphs readable.
// Traverse the full closure once, even when hundreds of nodes are visible.
export function overview(model, side, selected) {
  const root = model.roots[side];
  const parents = new Map([[root, null]]);
  const visible = new Set([root]), edges = [];
  for (const id of parents.keys()) {
    const node = model.nodes.get(id);
    for (const dep of node.uses) {
      if (parents.has(dep)) continue;
      parents.set(dep, id);
      if (!selected.has(dep)) continue;
      visible.add(dep);
      const path = [dep];
      let from = id;
      while (!visible.has(from)) {
        path.push(from);
        from = parents.get(from);
      }
      path.push(from);
      edges.push({ from, to: dep, path: path.reverse(),
        type: path.length > 2 ? 'path' : node.valueUses.includes(dep) ? 'value' : 'type' });
    }
  }
  return { visible, edges };
}
