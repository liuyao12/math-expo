/-
Adapted from Kazuki Okamura's Furstenberg_topology.lean, Apache-2.0.
https://github.com/Kazuki-Okamura/Lean4_Furstenberg-proof-of-the-infinitude-of-primes/blob/fc25e20205e42c94dd5772f3d0c150cc2778ee95/Furstenberg_topology.lean
Math Expo changes: narrow imports, scope the topology locally, omit unused lemmas,
and port the proof to Mathlib 4.33.1.
-/
import Mathlib.Topology.Bases
import Mathlib.Data.Nat.Prime.Defs
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

namespace Furstenberg
open Function
open Set
open TopologicalSpace

def arithprog (a b : ℤ) : Set ℤ := { x : ℤ | b ∣ (x - a) }

lemma exists_prime_dvd_int
  (x : ℤ) (hx1 : x ≠ 1) (hx2 : x ≠ -1) : ∃ p : ℕ, Nat.Prime p ∧ (p : ℤ) ∣ x := by
  have hnatAbs_ne_one : Int.natAbs x ≠ 1 := by
    intro h
    have hx : x = 1 ∨ x = -1 := by
      simpa [Int.natAbs_eq_iff] using h
    cases hx with
    | inl h1 => exact hx1 h1
    | inr h2 => exact hx2 h2

  rcases Nat.exists_prime_and_dvd hnatAbs_ne_one with ⟨p, hp, hpdvd⟩

  refine ⟨p, hp, ?_⟩

  have : (p : ℤ) ∣ Int.natAbs x := by
    exact_mod_cast hpdvd
  exact (Int.dvd_natAbs).mp this

lemma arithprog_infinite {a b : ℤ} (hb : b ≠ 0) :
  Set.Infinite (arithprog a b) := by
  classical
  have h_inj : Function.Injective (fun n : ℤ => a + n*b) := by
    intro m n h
    have h' : m * b = n * b := by
      exact add_left_cancel h

    have hmul : b * (m - n) = 0 := by
      have hsub : m * b - n * b = 0 := sub_eq_zero.mpr h'
      have hsub' : (m - n) * b = 0 := by
        simpa [sub_mul] using hsub
      simpa [mul_comm, mul_left_comm, mul_assoc] using hsub'

    have hmn : m - n = 0 := by
      rcases mul_eq_zero.mp hmul with hb0 | hmn
      · exact (hb hb0).elim
      · exact hmn
    linarith

  have h_range_inf :
      Set.Infinite (Set.range (fun n : ℤ => a + n*b)) :=
    Set.infinite_range_of_injective h_inj

  have h_subset : Set.range (fun n : ℤ => a + n*b) ⊆ arithprog a b := by
      intro x hx
      rcases hx with ⟨n, rfl⟩
      dsimp [arithprog]
      refine ⟨n, ?_⟩
      ring

  exact h_range_inf.mono h_subset

lemma arithprog_inter_contains
  {a₁ b₁ a₂ b₂ x : ℤ} (hb₁ : b₁ ≠ 0) (hb₂ : b₂ ≠ 0) (hx₁ : x ∈ arithprog a₁ b₁) (hx₂ : x ∈ arithprog a₂ b₂) :
  ∃ b : ℤ, b ≠ 0 ∧
    arithprog x b ⊆ arithprog a₁ b₁ ∩ arithprog a₂ b₂ := by
  refine ⟨b₁ * b₂, mul_ne_zero hb₁ hb₂, ?_⟩
  intro y hy
  constructor
  ·
    dsimp [arithprog] at *
    have h₁ : b₁ ∣ (y - x) := by
      have : b₁ ∣ b₁ * b₂ := ⟨b₂, rfl⟩
      exact dvd_trans this hy
    have h₂ : b₁ ∣ (x - a₁) := hx₁
    have : b₁ ∣ (y - a₁) := by
      simpa [sub_eq_add_neg, add_assoc, add_left_comm, add_comm]
        using Int.dvd_add h₁ h₂
    exact this
  ·
    dsimp [arithprog] at *
    have h₁ : b₂ ∣ (y - x) := by
      have : b₂ ∣ b₁ * b₂ := ⟨b₁, by ring⟩
      exact dvd_trans this hy
    have h₂ : b₂ ∣ (x - a₂) := hx₂
    have : b₂ ∣ (y - a₂) := by
      simpa [sub_eq_add_neg, add_assoc, add_left_comm, add_comm]
        using Int.dvd_add h₁ h₂
    exact this

def arithprog_basis : Set (Set ℤ) :=
  { s | ∃ a b, b ≠ 0 ∧ s = arithprog a b }

local instance : TopologicalSpace ℤ := TopologicalSpace.generateFrom arithprog_basis

theorem is_basis_arithprog : IsTopologicalBasis arithprog_basis := by
  refine IsTopologicalBasis.mk ?_ ?_ ?_

  · intro t₁ ht₁ t₂ ht₂ x hx
    rcases ht₁ with ⟨a₁, b₁, hb₁, rfl⟩
    rcases ht₂ with ⟨a₂, b₂, hb₂, rfl⟩
    rcases arithprog_inter_contains hb₁ hb₂ hx.1 hx.2 with ⟨b, hb, hsub⟩
    use arithprog x b
    constructor
    ·
      refine ⟨x, b, hb, rfl⟩
    ·
      exact ⟨by simp [arithprog], hsub⟩

  · ext x
    simp
    use arithprog x 1
    constructor
    ·

      refine ⟨x, 1, one_ne_zero, rfl⟩
    ·
      simp [arithprog]

  ·
    rfl

lemma arithprog_isOpen_new {a b : ℤ} (hb : b ≠ 0) : IsOpen (arithprog a b) := by
  apply TopologicalSpace.GenerateOpen.basic
  use a, b, hb

theorem Furstenberg_open_infinite
  {U : Set ℤ} (hopen : IsOpen U) (hne : U.Nonempty) :
  Set.Infinite U :=
by
  rcases hne with ⟨x, hx⟩

  rw [is_basis_arithprog.isOpen_iff] at hopen

  rcases hopen x hx with ⟨S, ⟨a, b, hb, rfl⟩, hxS, hsub⟩

  exact (arithprog_infinite hb).mono hsub

-- Each point in the complement has a disjoint progression of the same step.
lemma arithprog_compl_isOpen {a b : ℤ} (hb : b ≠ 0) : IsOpen ((arithprog a b)ᶜ) := by
  refine isOpen_iff_forall_mem_open.mpr fun x hx =>
    ⟨arithprog x b, ?_, arithprog_isOpen_new hb, by simp [arithprog]⟩
  intro y hy hya
  apply hx
  change b ∣ x - a
  have : b ∣ (y - a) - (y - x) := Int.dvd_sub hya hy
  rwa [sub_sub_sub_cancel_left] at this

theorem infinite_primes_furstenberg :Set.Infinite {p : ℕ | Nat.Prime p} := by
  intro hfin
  classical
  have hPfin : Set.Finite {p : ℕ | Nat.Prime p} := hfin
  let P : Finset ℕ := hPfin.toFinset
  have hP : ∀ p : ℕ, p ∈ P ↔ Nat.Prime p := by
    intro p; exact hPfin.mem_toFinset

  have hPm : ({1, -1} : Set ℤ) = ⋂ q ∈ P, (arithprog 0 (q : ℤ))ᶜ := by
    classical
    ext x
    constructor
    ·
      intro hx
      rcases hx with rfl | rfl
      ·
        simp [arithprog]
        intro q hq hdiv
        have hq' : Nat.Prime q := by
          have : q ∈ {p : ℕ | Nat.Prime p} := by
            simpa [P] using hq
          simpa using this
        have : q = 1 := Nat.eq_one_of_dvd_one (by exact_mod_cast hdiv)
        exact hq'.ne_one this
      ·
        simp [arithprog]
        intro q hq hdiv
        have hq' : Nat.Prime q := by
          have : q ∈ {p : ℕ | Nat.Prime p} := by
            simpa [P] using hq
          simpa using this
        have : q = 1 := Nat.eq_one_of_dvd_one (by exact_mod_cast hdiv)
        exact hq'.ne_one this

    ·
      intro hx
      by_contra h
      have hx' : x ≠ 1 ∧ x ≠ -1 := by
        simpa [not_or] using h
      rcases exists_prime_dvd_int x hx'.1 hx'.2 with ⟨p, hp, hpdvd⟩
      have : x ∈ arithprog 0 (p : ℤ) := by
        simpa [arithprog] using hpdvd
      have hxall : ∀ q ∈ P, x ∈ (arithprog 0 (q : ℤ))ᶜ := by
        simpa using hx
      have hpP : p ∈ P := by
        simpa [P] using hp
      exact hxall p hpP this

  have hPm_open : IsOpen ({1, -1} : Set ℤ) := by
    classical
    have hfin' :
        (∀ q ∈ P, Nat.Prime q) →
          IsOpen (⋂ q ∈ P, (arithprog 0 (q : ℤ))ᶜ) := by
      refine Finset.induction_on P ?h0 ?hstep
      ·
        intro _
        simp
      · intro p P hp_notmem hPopen hPrime
        have hp' : Nat.Prime p := hPrime p (Finset.mem_insert_self p P)
        have hPrimeP : ∀ q ∈ P, Nat.Prime q := by
          intro q hq
          exact hPrime q (Finset.mem_insert_of_mem hq)
        have hop : IsOpen ((arithprog 0 (p : ℤ))ᶜ) :=
          arithprog_compl_isOpen (a := 0) (b := (p : ℤ))
            (by exact_mod_cast hp'.ne_zero)
        have hPopen' : IsOpen (⋂ q ∈ P, (arithprog 0 (q : ℤ))ᶜ) :=
          hPopen hPrimeP
        simpa [Finset.set_biInter_insert] using hop.inter hPopen'

    have hfin : IsOpen (⋂ q ∈ P, (arithprog 0 (q : ℤ))ᶜ) :=
      hfin' (by
        intro q hq
        exact (hP q).1 hq)

    simpa [hPm] using hfin

  have h_inf : Set.Infinite ({1, -1} : Set ℤ) :=
    Furstenberg_open_infinite (U := ({1, -1} : Set ℤ)) hPm_open (by
      refine ⟨(1 : ℤ), ?_⟩
      simp)

  have h_fin : Set.Finite ({1, -1} : Set ℤ) := by
    classical
    refine Set.Finite.ofFinset ({1, -1} : Finset ℤ) ?_
    intro x
    simp

  exact h_fin.not_infinite h_inf

end Furstenberg
