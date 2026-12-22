# Proofs

A fourth Math Expo component, published at `/proofs/`. One graph shows the transitive dependencies of two compiled Lean theorem declarations whose propositions the exporter checks for definitional equality. Selecting a declaration inspects its type, value, module, and direct dependencies. Shared declarations appear once in green. Gold and blue identify declarations used exclusively by the first and second proof respectively.

Zooming out retains prominent nodes. Importance is the count of distinct declarations referring to a node across the complete imported environment, including references in types and values. Roots and their direct prerequisites receive a display priority bonus. The page reports the imported environment, Lean version, declaration count, and reference count. The example uses Lean core. A Mathlib export measures importance across the Mathlib modules it loads. These counts depend on library coverage and on generated declarations.

Hidden chains become dashed edges. Each edge retains a witness path that can be inspected and revealed. The overview shows key steps, the middle level 28, and fine detail up to 200. Every declaration in the export remains searchable and can be pinned into the graph. Mutual dependencies are placed at the same level.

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

## Infinitude of primes

Open `/proofs/` or `?example=primes` to compare any two of four proofs. The checked conclusion in each case is `Set.Infinite {p : ℕ | p.Prime}`. The overview follows a shortest dependency path from the root to each selected mathematical step. The inspector lists all direct dependencies. Every node remains searchable within the selected pair. Counts include the roots and generated declarations.

* Euclid uses [Mathlib's factorial proof](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/Data/Nat/Prime/Infinite.lean).
* Euler uses a new Lean argument in `Euler.lean`. A finite Euler product dominates a harmonic partial sum. Summability of prime reciprocals would bound all those products, contradicting divergence of the harmonic series. Mathlib's separate `SumPrimeReciprocals` proof uses Erdős's counting argument.
* Furstenberg adapts [Kazuki Okamura's formalization](https://github.com/Kazuki-Okamura/Lean4_Furstenberg-proof-of-the-infinitude-of-primes/blob/fc25e20205e42c94dd5772f3d0c150cc2778ee95/Furstenberg_topology.lean), Apache-2.0. The topology is local. Each point outside a progression has a disjoint progression of the same step.
* Dirichlet applies [Mathlib's arithmetic progression theorem](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/LSeries/PrimesInAP.lean) with $p\equiv 1\pmod 4$.

The Dirichlet route in this version of Mathlib depends transitively on Euclid. In particular, `Nat.mem_factoredNumbers'` uses `Nat.exists_infinite_primes` to rule out zero, which is divisible by every prime. Select Dirichlet and choose **Trace this dependency** to inspect the chain. This describes the formalization, without claiming the dependency is mathematically necessary.

Reproduce with Lean 4.33.1 in a Lake environment with Mathlib at `0df444a360eaa60ab8c11dca51a86af692955474`. Set `proofs` to the absolute path of this project. Run from the Lake workspace. The compact export skips printing elaborated bodies but still traces them.

```sh
out=$(mktemp -d)
for module in Furstenberg Euler Primes; do
  lake env env LEAN_PATH="$out:$(lake env printenv LEAN_PATH)" lean -R "$proofs/lean" -o "$out/$module.olean" "$proofs/lean/$module.lean" || exit 1
done
lake env env LEAN_PATH="$out:$(lake env printenv LEAN_PATH)" lean --run "$proofs/scripts/ExportProofs.lean" --compact Primes PrimeProofs.euclid PrimeProofs.euler PrimeProofs.furstenberg PrimeProofs.dirichlet > "$out/trace.json"
node "$proofs/scripts/pack-primes.mjs" "$out/trace.json"
```

The compressed export is bundled with the site. The local file picker accepts ordinary two-root JSON exports.
