# Foundations architecture

The principles are not a pile of isolated programming concepts. They form a coherent architectural vocabulary for processing information over time.

![First-principles architecture](/diagrams/foundations.svg)

| Foundation | Contribution |
|---|---|
| Value and computation | Cardinality, availability, description, execution, absence |
| Functional programming | Pure transformations and logical dependencies |
| Causality and state | Events, intentions, transitions, changes and propagation |
| State machines | Memory and a model of behavior |
| Communication protocols | Delivery, connection and lifecycle |
| Signal processing | Composition of transformations over time |
| Execution policies | Coordination, concurrency, cancellation, distribution |
| Control theory (next) | Action on the environment through observation and feedback |

This is a teaching architecture, not a strict formal hierarchy. The disciplines overlap and reinforce each other.

## Three kinds of logic

| Logic | Model | Question |
|---|---|---|
| Value logic | A → B | What is calculated? |
| Behavior logic | (S,A) → (S',O) | How does behavior evolve? |
| Interaction logic | Producer ⇄ Consumer | How do participants communicate? |

Execution adds a fourth concern: when are evaluations performed, which work overlaps, which relationships are cancelled, and which execution is shared?

## Static versus dynamic topology

A static network describes known logical dependencies. In a dynamic network, new computations are produced in response to incoming information. A shared execution and multiple independent executions may have identical value logic but different connection behavior.

## Invariants to carry forward

- A state remains valid under every legal transition.
- A communication relationship cannot deliver after termination or cancellation.
- A derived value is computed from its declared inputs, not from an independent conflicting copy of truth.
- Sharing and cancellation must be specified at the level of actual execution and resource ownership.
- A causal processor uses available inputs and remembered information, not future input that has not arrived.

## Next

Now that the computational problems are familiar, we can introduce the [RxJS bridge](10-rxjs-bridge.md). The purpose is not to memorize names but to identify strategies and their implementations.
