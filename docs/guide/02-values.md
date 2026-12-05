# 2 · Values, time and computation

The fundamental question is: what are the possible relationships between a computation, its values, time and the consumer of those values?

## Seven computational models

| Model | Essential property | Illustrative type |
|---|---|---|
| Function call | Direct evaluation | `(x: A) => B` |
| Function callback | Delegated delivery | `(receive: (a: A) => void) => void` |
| Promise | One eventual outcome | `Promise<A>` |
| Thunk | Deferred evaluation | `() => A` |
| Array | Values coexisting in memory | `A[]` |
| Temporal sequence | Individual values delivered over time | `(Time, A)*` |
| Null | Explicitly represented absence | `A \| null` |

A function may return immediately, throw or never return. Callbacks may execute synchronously or asynchronously, once or repeatedly; their timing is not implied by their type. A JavaScript Promise represents at most one settled outcome (fulfillment or rejection), and may remain pending. Its executor runs at construction; a thunk can defer constructing the Promise itself.

These models are not mutually exclusive. A thunk can return an array or a Promise; callbacks can deliver values from either.

## Space versus time

```text
Values in memory
  [ A ][ B ][ C ][ D ][ E ]
    0    1    2    3    4     index →

Values arriving over time
  ── A ───── B ─ C ─────── D ─── E ──→ time
```

An array represents a finite indexed collection. A temporal sequence describes zero, one or many deliveries, potentially indefinitely. Delivery can even be synchronous; time means ordering and availability, not a mandatory delay.

| Successful payload cardinality | Available together | May arrive over time |
|---|---|---|
| One | Direct value | Eventual value |
| Many | Array | Temporal sequence |

The axes are conceptual, not a strict type classification. Arrays can be empty, values can themselves be collections, and a Promise can fulfill with an array.

## Six dimensions

- **Cardinality:** zero, one, many, potentially unbounded.
- **Availability:** immediate, eventual, repeated over time.
- **Evaluation:** now, on demand, or upon an external trigger.
- **Delivery:** return, pull, or push.
- **Representation:** materialized collection or individual deliveries.
- **Outcome:** produce, finish, fail, continue, or be cancelled.

## Description, execution and delivery

```text
Description ──evaluate──> Execution ──produce──> Values
```

A description can exist without execution. One description can be evaluated multiple times. One execution can produce many values or none. These distinctions later make cancellation, repeated evaluation and sharing meaningful.

## Absence is not silence

| Observation | Meaning |
|---|---|
| null delivered | One actual value representing absence |
| Empty array delivered | One collection containing zero elements |
| Pending | No outcome yet |
| Finished empty | No payload was delivered |
| Failed | A failure occurred |
| Cancelled | The communication or execution was stopped |

An absent payload, an absent delivery and a terminal outcome are different facts.

## TypeScript, after the intuition

```ts
const value = 42
const absent: number | null = null
const values = [1, 2, 3]
const eventual = Promise.resolve(42)
const compute = (): number => 42
const computeMany = (): number[] => [1, 2, 3]
const computeLater = (): Promise<number> => Promise.resolve(42)
const deliver = (receive: (value: number) => void): void => {
  receive(1)
  receive(2)
  receive(3)
}
```

The callback example delivers synchronously. The deferred function body does not run until invoked.

**Exercise:** Contrast a Promise that fulfills with null, a pending Promise, and an empty sequence. Which of them delivered a value?

**Takeaway:** Values are the substance; computation produces them; space and time determine availability; delivery connects production with consumption.
