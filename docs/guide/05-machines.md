# 5 · State machines

The transition function becomes the heart of a machine when its previous result is remembered and supplied to the next evaluation.

```text
                 ┌──── State memory ◀──────┐
                 │                         │
                 ▼                         │
Input ────────> Transition ────────> Next state
                 │
                 └─────────────────> Output
```

The transition function may remain pure and stateless. The surrounding machine owns memory. Behavior is the evolution of the system in response to an ordered sequence of inputs.

## State summarizes the relevant past

For a deterministic model, a sufficient state representation captures the historical information needed to determine future behavior given future inputs. It need not retain the entire action history.

Sₙ₊₁ = T(Sₙ, Aₙ).

An ordinary function transforms a value; a state transition function derives the next state; a state machine realizes successive transitions.

## Mealy machine

A classical deterministic Mealy machine can be described by the six-tuple M = (S, s₀, A, O, T, G).

| Component | Responsibility |
|---|---|
| S | State space |
| s₀ ∈ S | Initial state |
| A | Input alphabet or space |
| O | Output alphabet or space |
| T: S × A → S | Next-state function |
| G: S × A → O | Output function |

In the classical finite-state case the sets are finite. Generalized computational machines may have richer or unbounded data.

A convenient pure functional representation combines the responsibilities:

`step: (S, A) → (S', O)`

Outputs can be effect descriptions, rather than performed effects. For processors that may emit zero or more values, generalize O to an output sequence or a sequence of protocol commands.

## Moore and Mealy

| Moore | Mealy |
|---|---|
| G: S → O | G: (S,A) → O |
| Output depends on state | Output depends on state and input |
| Cart total derived from state | Quantity limit notification for an action |

A Moore-style derivation of state does not itself specify when or how outputs are distributed. Distribution is an additional architectural concern.

## Cart state machine

```text
          Add           Add
    (0) ───────> (1) ───────> (2)
        <───────     <───────
         Remove       Remove

Remove at 0: self-transition
Add at 2: self-transition
```

| Current | Input | Next | Output |
|---:|---|---:|---|
| 0 | Add | 1 | ProductAdded |
| 1 | Add | 2 | ProductAdded |
| 2 | Add | 2 | QuantityLimitReached |
| 2 | Remove | 1 | ProductRemoved |
| 1 | Remove | 0 | ProductRemoved |
| 0 | Remove | 0 | CartAlreadyEmpty |

### TypeScript

```ts
type Quantity = 0 | 1 | 2
type Action = 'Add' | 'Remove'
type Output = 'ProductAdded' | 'ProductRemoved'
  | 'QuantityLimitReached' | 'CartAlreadyEmpty'

const step = (
  state: Quantity,
  action: Action
): readonly [Quantity, Output] => {
  if (action === 'Add') {
    return state === 2
      ? [2, 'QuantityLimitReached']
      : [state === 0 ? 1 : 2, 'ProductAdded']
  }
  return state === 0
    ? [0, 'CartAlreadyEmpty']
    : [state === 2 ? 1 : 0, 'ProductRemoved']
}
```

**Verification:** For all six state/input pairs, the result is in {0,1,2}; precisely one output is produced. Add at 2 and Remove at 0 preserve state. Three Add inputs from zero give three outputs but only two changes.

## Where does time belong?

The basic machine has no inherent physical clock. The environment or a time source supplies inputs, including timeout signals. The transition determines what happens, not when an input arrives. Execution realizes the transition; the environment and scheduling determine timing and order.

## Composition of behavior

The output of one machine can become the input of another. This produces networks of behavioral computations: serial, parallel, branching, converging and feedback structures. Coordinating multiple machines introduces ordering, scheduling, cancellation and shared ownership questions.

**Takeaway:** A state machine combines memory, transition and output. It models behavior, independently of the domain and communication mechanism.
