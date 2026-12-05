# 3 · Functional programming

We distinguish instructing a machine to perform operations from describing logical relationships between values.

## Statement versus function

| Imperative thinking | Functional thinking |
|---|---|
| Sequence of instructions | Composition of functions |
| Control flow | Dataflow |
| Modify existing state | Derive a new value |
| Execution history | Explicit logical dependencies |
| What should happen next? | How is the result derived? |

Statements need not mutate global state, and functions need not be pure. The contrast is between imperative state-changing instructions and pure composable computations, not a syntactic ban on statements. In JavaScript assignments themselves are expressions.

```text
Instruction 1 → Instruction 2 → Instruction 3
     ↓               ↓               ↓
   State₁          State₂          State₃

A ── f ──> B ── g ──> C ── h ──> D
```

## Purity and explicit dependencies

A pure function depends on its input values and has no observable side effects. A hidden dependency on changing global state, random values, current time or external I/O makes local reasoning harder. Pass relevant information explicitly. Immutable captured constants are compatible with purity.

Referential transparency means an expression may be substituted with its value without changing observable behavior (under the chosen semantic model; reference identity, resource use and exceptions matter in JavaScript). Pure computation supports local reasoning, testability and composability.

## Composition creates topology

For compatible functions f: A → B, g: B → C and h: C → D, the composition h ∘ g ∘ f is a function A → D.

The arrows describe logical dependencies. The required evaluation order follows from them, but independent branches need not be evaluated in a fixed relative order.

```text
Cart items → Subtotal ──────────────────┐
                   ├─> Discount ────────┤
                   └─> Surcharge ───────┤
                                        ↓
                                     Final price
```

This separates computational structure from execution strategy.

Composition of mathematical functions is associative. Arbitrary side-effectful JavaScript functions, throwing behavior, identity observations and evaluation mechanisms require care when applying algebraic laws.

## State transformation

Instead of secretly mutating a shared variable, make the previous state and action explicit:

`f: (State, Action) → State`

State is not eliminated; state is produced. The previous value remains unmodified (if it is retained). This does not require retaining all previous states in memory.

## Computation and effects

```text
External input → Pure computational core → External effect
                   derive · transform
```

Reading data, rendering a result and requesting network activity are necessary interactions. Keep them distinct from the pure logic that derives results or effect descriptions. Producing many values, representing absence or deferring evaluation is not inherently a side effect.

## TypeScript

```ts
// Imperative: follow the history of assignments.
let price = 100
price = price - 20
price = price * 1.1
price = Math.round(price)

// Functional: each computation has a contract.
const discount = (price: number): number => price - 20
const surcharge = (price: number): number => price * 1.1
const round = (price: number): number => Math.round(price)
const calculatePrice = (price: number): number =>
  round(surcharge(discount(price)))

const compose =
  <A, B, C>(f: (a: A) => B, g: (b: B) => C) =>
  (a: A): C => g(f(a))

const calculate = compose(compose(discount, surcharge), round)
```

Both calculations give 88. Composition is itself reusable and parameterized.

**Exercise:** Draw the dependency graph of a subtotal, discount and tax calculation. Identify which computations are independent and which depend on changing external data.

**Takeaway:** Functions establish relationships; composition establishes dependencies; dependencies establish structure; time determines availability; effects connect computation to the world.
