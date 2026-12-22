import Mathlib.NumberTheory.EulerProduct.Basic
import Mathlib.Analysis.PSeries

namespace Euler

noncomputable def reciprocal : ℕ →* ℝ where
  toFun n := (n : ℝ)⁻¹
  map_one' := by simp
  map_mul' a b := by simp [mul_comm]

lemma harmonic_le_product (N : ℕ) :
    ∑ n ∈ Finset.range N, (n : ℝ)⁻¹ ≤ ∏ p ∈ N.primesBelow, (1 - (p : ℝ)⁻¹)⁻¹ := by
  have small : ∀ {p : ℕ}, p.Prime → ‖reciprocal p‖ < 1 := by
    intro p hp
    change ‖(p : ℝ)⁻¹‖ < 1
    rw [Real.norm_of_nonneg (by positivity)]
    exact inv_lt_one_of_one_lt₀ (by exact_mod_cast hp.one_lt)
  have hs := (EulerProduct.summable_and_hasSum_smoothNumbers_prod_primesBelow_geometric small N).2
  let g := (N.smoothNumbers).indicator fun n : ℕ => (n : ℝ)⁻¹
  have hg : HasSum g (∏ p ∈ N.primesBelow, (1 - (p : ℝ)⁻¹)⁻¹) :=
    hasSum_subtype_iff_indicator.mp hs
  rw [← hg.tsum_eq]
  refine le_trans (Finset.sum_le_sum ?_) (hg.summable.sum_le_tsum _ (fun i _ =>
    Set.indicator_nonneg (fun n _ => by positivity) _))
  intro i hi
  by_cases h : i = 0
  · simp [g, h, Set.indicator]
  · exact le_of_eq (Set.indicator_of_mem
      (Nat.mem_smoothNumbers_of_lt (Nat.pos_of_ne_zero h) (Finset.mem_range.mp hi)) (fun n => (n : ℝ)⁻¹)).symm

lemma factor_le (p : ℕ) (hp : p.Prime) :
    (1 - (p : ℝ)⁻¹)⁻¹ ≤ 1 + 2 * (p : ℝ)⁻¹ := by
  have h : 2 ≤ (p : ℝ) := by exact_mod_cast hp.two_le
  have h' : 0 < (p : ℝ) := by linarith
  have hi : (p : ℝ)⁻¹ ≤ 1 / 2 := by rw [inv_eq_one_div]; exact one_div_le_one_div_of_le (by norm_num) h
  rw [inv_le_iff_one_le_mul₀ (by linarith : 0 < 1 - (p : ℝ)⁻¹)]
  nlinarith [mul_nonneg (inv_nonneg.mpr h'.le) (sub_nonneg.mpr hi)]

theorem reciprocals_diverge :
    ¬ Summable ({p : ℕ | p.Prime}.indicator fun n => (n : ℝ)⁻¹) := by
  intro h
  let g := {p : ℕ | p.Prime}.indicator fun n => (n : ℝ)⁻¹
  apply Real.not_summable_natCast_inv
  refine summable_of_sum_range_le (c := Real.exp (2 * ∑' n, g n)) (fun n => by positivity) ?_
  intro N
  refine (harmonic_le_product N).trans ?_
  have hpos : ∀ p : ℕ, 0 ≤ g p := fun p => Set.indicator_nonneg (fun _ _ => by positivity) _
  calc
    _ ≤ ∏ p ∈ N.primesBelow, (1 + 2 * g p) := by
      apply Finset.prod_le_prod
      · intro p hp
        have h₁ := (Nat.prime_of_mem_primesBelow hp).one_lt
        exact inv_nonneg.mpr (sub_nonneg.mpr (inv_lt_one_of_one_lt₀ (by exact_mod_cast h₁)).le)
      · intro p hp
        have h₁ := Nat.prime_of_mem_primesBelow hp
        rw [show g p = (p : ℝ)⁻¹ from Set.indicator_of_mem h₁ _]
        exact factor_le p h₁
    _ ≤ Real.exp (∑ p ∈ N.primesBelow, 2 * g p) :=
      Real.prod_one_add_le_exp_sum _ (fun p => mul_nonneg (by norm_num) (hpos p))
    _ ≤ _ := by
      rw [← Finset.mul_sum]
      exact Real.exp_le_exp.mpr (mul_le_mul_of_nonneg_left
        (h.sum_le_tsum _ (fun n _ => hpos n)) (by norm_num))

end Euler
