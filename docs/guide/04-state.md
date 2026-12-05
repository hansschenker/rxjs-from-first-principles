# 4 · Events, actions and state evolution

A pure function can describe how an application evolves: f: (State, Action) → State.

## The causal relationship

```text
Environment: Event (what happened)
              ↓ interpret
Application: Action (what is intended)
              ↓
Current state → Transition rules → Next state
                                     ↓ compare
                               Change detection
                                     ↓ policy
                               State propagation
                                  ↙   ↓   ↘
                             Derived information
```

| Concept | Question |
|---|---|
| Event | What happened? |
| Action | What is intended to happen? |
| State | What is currently true? |
| Transition | How is the next state calculated? |
| Change | Is the next state meaningfully different? |
| Propagation | Who needs to receive state? |
| Dependency | What can be derived from state? |

Here Action means a command or intention, rather than a notification of fact. Some architectures use the word differently. An event can be represented as (time, information), including a timestamp where useful; a timestamp need not be embedded in every payload. Events can occur synchronously or asynchronously. An interpretation can ignore an event, depend on state, or yield multiple actions. Actions can also originate internally.

Examples: AddButtonClicked is an environmental event; AddProduct is an intention; ProductAdded is a domain event reporting a successful change. The latter is not guaranteed by the first two.

## State transition is not state change

Consider a cart with a maximum quantity of two. Each action is evaluated.

| Current | Action | Next | Changed? |
|---:|---|---:|---|
| 0 | Add | 1 | Yes |
| 1 | Add | 2 | Yes |
| 2 | Add | 2 | No |
| 2 | Remove | 1 | Yes |

Sₙ₊₁ = f(Sₙ, Aₙ). Change detection compares Sₙ₊₁ with Sₙ using a chosen equivalence relation. A transition may be a self-transition. The notification policy may propagate every result or only changes.

## Two dimensions: evolution and propagation

![State evolution and state propagation](/diagrams/state-axes.svg)

| Horizontal: state evolution | Vertical: state propagation |
|---|---|
| Temporal dependency on previous state | Logical dependency on current state |
| Produces the next state | Distributes and derives information |
| Which action changes the state? | Which dependents receive the state? |

The cart is the source of truth. Item count, total price and emptiness are derived from its current snapshot; they need not keep independent copies of cart state.

State propagation has policies: deliver an initial snapshot or not; suppress unchanged results or not; notify immediately or later; ensure dependents see a consistent snapshot where required. State evolution and propagation are conceptually orthogonal, not independent of all scheduling and consistency concerns.

## Events after state changes

ButtonClicked → AddProduct → transition → ProductAdded (if successful).

An event reports an occurrence; a snapshot describes a condition. A successful transition may generate a domain event which triggers further actions. A no-change transition may also generate an output, such as QuantityLimitReached.

## TypeScript

```ts
type State = Readonly<{
  quantity: number
  maxQuantity: number
  unitPrice: number
}>

type Action = { type: 'AddProduct' } | { type: 'RemoveProduct' }

const transition = (state: State, action: Action): State => {
  switch (action.type) {
    case 'AddProduct':
      return state.quantity < state.maxQuantity
        ? { ...state, quantity: state.quantity + 1 }
        : state
    case 'RemoveProduct':
      return state.quantity > 0
        ? { ...state, quantity: state.quantity - 1 }
        : state
  }
}

const itemCount = (s: State): number => s.quantity
const totalPrice = (s: State): number => s.quantity * s.unitPrice
const isEmpty = (s: State): boolean => s.quantity === 0
```

Replay the same ordered actions with the same initial state and pure transition function to reproduce the state sequence. Time or external input relevant to the result must be captured explicitly.

**Exercise:** Starting from zero with maximum quantity three, add four times. How many events, actions, transitions, changes and propagations occur under each of the two propagation policies?

**Answer:** Four events, four actions, four evaluations, three changes; either three or four resulting propagations, excluding initial delivery.

**Takeaway:** Evolution produces state. Propagation makes that state available. Derivation produces dependent knowledge.
