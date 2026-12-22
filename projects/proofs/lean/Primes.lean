import Mathlib.NumberTheory.LSeries.PrimesInAP
import Furstenberg
import Euler

namespace PrimeProofs

theorem euclid : Set.Infinite {p : ℕ | p.Prime} :=
  Nat.infinite_setOfPred_prime

theorem euler : Set.Infinite {p : ℕ | p.Prime} := by
  intro h
  apply Euler.reciprocals_diverge
  apply summable_of_hasFiniteSupport
  exact h.subset Set.support_indicator_subset

theorem furstenberg : Set.Infinite {p : ℕ | p.Prime} :=
  Furstenberg.infinite_primes_furstenberg

theorem dirichlet : Set.Infinite {p : ℕ | p.Prime} :=
  (Nat.infinite_setOfPred_prime_and_modEq (q := 4) (a := 1) (by decide) (by decide)).mono
    fun _ hp => hp.1

end PrimeProofs
