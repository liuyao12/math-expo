import Init

namespace ProofComparison

/-- Commutativity by invoking the library theorem. -/
theorem viaLibrary (m n : Nat) : m + n = n + m :=
  Nat.add_comm m n

/-- The same proposition, proved by induction on the second argument. -/
theorem viaInduction (m n : Nat) : m + n = n + m := by
  induction n with
  | zero => exact (Nat.zero_add m).symm
  | succ n ih =>
    exact (congrArg Nat.succ ih).trans (Nat.succ_add n m).symm

end ProofComparison
