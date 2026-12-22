# Proofs

A fourth Math Expo component, published at `/proofs/`. Two graphs show the transitive dependencies of two compiled Lean theorem declarations whose propositions the exporter checks for definitional equality. Selecting a declaration inspects its type, value, module, and direct dependencies. Shared declarations have matching positions and colors. Both panes pan and zoom together.

Zooming out retains prominent nodes. Importance is the count of distinct declarations referring to a node across the complete imported environment, including references in types and values. Roots and their direct prerequisites receive a display priority bonus. The page reports the imported environment, Lean version, declaration count, and reference count. The example uses Lean core. A Mathlib export measures importance across the Mathlib modules it loads. These counts depend on library coverage and on generated declarations.

Hidden chains become dashed edges. Each edge retains a witness path that can be inspected and revealed. The overview shows 12 nodes, the middle level 28, and fine detail up to 200. Every declaration in the export remains searchable and can be pinned into either view. Mutual dependencies are placed at the same level.

## Export two proofs

The included exporter targets Lean 4.35.0. Work inside the Lake project containing the proofs, with that project's dependencies installed and its modules compiled. Download or copy `scripts/ExportProofs.lean`, then run

```sh
lake env lean --run ExportProofs.lean MyModule myProofA myProofB > comparison.json
```

Multiple modules can be supplied as a comma-separated argument. Both named declarations must be theorems. The exporter rejects different propositions and dependency closures containing `sorryAx`. It records constants used by elaborated proofs and types, recursively through opaque bodies where the environment provides them. References are declaration dependencies, so tactic execution and intermediate tactic goals are represented by the resulting term.

Use **Load Lean export** on the site. Files are read locally in the browser. The site renders exporter data and its reported proposition check. It does not run the Lean kernel on uploaded JSON. Arbitrary pasted Lean text requires compilation in the user's Lean project first.

## Reproduce the included comparison

```sh
npm run export-demo --workspace=projects/proofs
npm run build:proofs
node projects/proofs/scripts/check.mjs
```

The pinned toolchain is in `lean-toolchain`. Set `LEAN=/absolute/path/to/lean` to choose the executable. The export includes a SHA-256 of the included proof source for reproducibility. Normal website builds consume the checked-in export and require Node.js only. The Lean compilation is performed when regenerating the export.
