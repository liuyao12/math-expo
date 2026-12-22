import Lean

open Lean Meta

structure GraphNode where
  id : String
  kind : String
  statement : String
  expression : Option String
  module : String
  typeUses : Array String
  valueUses : Array String
  references : Nat
  members : Array (String × String)
  deriving ToJson

structure GraphCorpus where
  label : String
  declarations : Nat
  edges : Nat
  modules : Nat
  deriving ToJson

structure ProofExport where
  schema : Nat := 1
  leanVersion : String
  roots : Array String
  sameProposition : Bool
  corpus : GraphCorpus
  nodes : Array GraphNode
  deriving ToJson

def declarationKind (env : Environment) (c : ConstantInfo) : String :=
  if isStructure env c.name then "structure" else
  match c with
  | .thmInfo _ => "theorem"
  | .axiomInfo _ => "axiom"
  | .defnInfo _ => "definition"
  | .opaqueInfo _ => "opaque"
  | .inductInfo _ => "inductive"
  | .ctorInfo _ => "constructor"
  | .recInfo _ => "recursor"
  | .quotInfo _ => "quotient"

def main (args : List String) : IO Unit := do
  let compact := args.head? == some "--compact"
  let modules :: left :: right :: more := if compact then args.drop 1 else args
    | throw (IO.userError "Usage: lake env lean --run ExportProofs.lean [--compact] Module[,Module...] proofA proofB [proofC ...]")
  let roots := (left :: right :: more).toArray
  if roots.toList.eraseDups.length != roots.size then throw (IO.userError "Choose different theorem declarations")
  initSearchPath (← findSysroot)
  let imports := (modules.splitOn ",").toArray.map fun name => ({ module := name.toName } : Import)
  let env ← importModules imports {} (level := .private)
  let context : PPContext := { env, opts := ({} : Options).set `maxRecDepth (DataValue.ofNat 10000) |>.set `pp.width (DataValue.ofNat 90) }
  for name in roots do
    unless env.find? name.toName |>.any (fun c => c matches .thmInfo _) do
      throw (IO.userError s!"Expected a compiled theorem: {name}")
    let same ← context.runMetaM do
      let a ← mkConstWithFreshMVarLevels left.toName
      let b ← mkConstWithFreshMVarLevels name.toName
      let aType ← inferType a
      let bType ← inferType b
      return (← isProp aType) && (← isDefEq aType bType)
    unless same do throw (IO.userError "The theorems do not have definitionally equal propositions")
  -- Measure references across the complete loaded environment, beyond these proofs.
  let mut incoming : NameMap Nat := {}
  let mut corpusSize := 0
  let mut edgeCount := 0
  for (name, c) in env.constants.toList do
    corpusSize := corpusSize + 1
    for dependency in c.getUsedConstantsAsSet.toArray do
      if dependency != name then
        incoming := incoming.insert dependency (incoming.find? dependency |>.getD 0 |>.succ)
        edgeCount := edgeCount + 1
  let mut queue := roots.map String.toName
  let mut seen : NameSet := .ofList queue.toList
  let mut nodes : Array GraphNode := #[]
  let progress ← IO.getStderr
  let mut next := 0
  while next < queue.size do
    if compact && next % 2000 == 0 then progress.putStrLn s!"Inspecting declaration {next} of {queue.size} reached"
    let name := queue[next]!
    next := next + 1
    let some c := env.find? name
      | throw (IO.userError s!"Missing dependency: {name}")
    let deps := c.getUsedConstantsAsSet.toArray.filter (· != name) |>.qsort Name.quickLt
    for dep in deps do
      unless seen.contains dep do
        seen := seen.insert dep
        queue := queue.push dep
    let typeUses := c.type.getUsedConstantsAsSet.toArray.filter (· != name) |>.qsort Name.quickLt
    let valueUses := c.value? (allowOpaque := true) |>.map (fun e => e.getUsedConstantsAsSet.toArray.filter (· != name) |>.qsort Name.quickLt) |>.getD #[]
    let statement ← context.runMetaM do return (← ppExpr c.type).pretty
    let expression ← if compact then pure none else match c.value? (allowOpaque := true) with
      | none => pure none
      | some value => context.runMetaM do return some (← ppExpr value).pretty
    let memberNames := if isStructure env name then
      (getStructureFields env name).filterMap (getProjFnForField? env name)
      else match c with
        | .inductInfo value => value.ctors.toArray
        | _ => #[]
    let mut members := #[]
    for member in memberNames do
      if let some info := env.find? member then
        let signature ← context.runMetaM do return (← ppExpr info.type).pretty
        members := members.push (member.toString, signature)
    let module := env.getModuleIdxFor? name |>.map (fun index => env.header.moduleNames[index.toNat]!.toString) |>.getD modules
    nodes := nodes.push {
      id := name.toString, kind := declarationKind env c, statement, expression, module
      typeUses := typeUses.map Name.toString, valueUses := (deps.filter fun d => valueUses.contains d || !typeUses.contains d).map Name.toString
      references := incoming.find? name |>.getD 0
      members
    }
  if seen.contains `sorryAx then throw (IO.userError "A proof depends on sorryAx")
  let result : ProofExport := {
    leanVersion := Lean.versionString, roots, sameProposition := true
    corpus := { label := modules, declarations := corpusSize, edges := edgeCount, modules := env.header.moduleNames.size }
    nodes
  }
  (← IO.getStdout).putStrLn (toJson result).compress
