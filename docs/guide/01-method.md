# 1 · The first-principles method

> Understand the problem. Discover the principle. Derive the architecture.

Our [opening chapter](00-computation-model.md) identifies RxJS as an implementation of a reactive computation model. We now work from first principles to understand why its computational relationships and execution policies take the form they do.

Instead of starting with a catalogue of operators, begin with elementary computational necessities. Why do we need to describe values that become available later? What is the difference between describing a computation and executing it? Why does communication need a lifecycle? How do we establish dependencies between values that do not exist at the same moment?

The purpose is to reconstruct the mental model, rather than memorize a particular API.

## The Mountain View

![The mountain of understanding — light-grey Alpine rock, green foothills and the magenta RxJS summit flag](/diagrams/mountain-rxjs.svg)

Learning RxJS is like climbing a mountain. At the bottom we see syntax, individual operators and isolated implementation details. As we climb, patterns and strategies emerge, then architecture, and finally the fundamental principles that connect everything. At the summit we recognize RxJS as a coherent whole.

The individual details have not changed — our perspective has changed.

> **The deeper we investigate the foundations, the higher our perspective becomes.**

## The teaching progression

```text
Computational problem
        ↓
First principle
        ↓
Topology → Policy family → Strategy → Parameterization
        ↓
Compose the description
        ↓
Connect the description
```

In the foundation rounds we deliberately postpone library-specific terminology. In the [bridge chapter](10-rxjs-bridge.md), we recognize familiar implementations of the principles already understood.

## Our seven rounds

| Round | Subject | Discovery |
|---|---|---|
| 1 | Method | Derive the technology from the problem |
| 2 | Value availability | Cardinality, space, time, evaluation |
| 3 | Functional programming | Logical dependencies |
| 4 | State evolution | Events, actions, changes, propagation |
| 5 | State machine | Memory and composable behavior |
| 6 | Protocol | Communication, connection, lifecycle |
| 7 | Signal processing | Transformation of information over time |

Control theory is the next proposed investigation: how observation becomes a basis for action through feedback.

## Longer-term curriculum

The original Round 1 roadmap proposed fifteen themes: reactive world; sequence; duality; protocol; connection; description versus execution; transformation; composition; topology; memory; coordination; dynamic workflows; execution strategies; distribution; and the reactive application. These themes can be expanded after the foundations.

## Teaching method

Intuition → Specification → Verification.

For every concept, identify the problem, draw the structural relationship, explain what changes over time, specify the behavioral rule, and only then write code. Verify the rule with examples, counterexamples and invariants.

**Reflection:** If the library disappeared tomorrow, which problems would remain? Those are the principles worth teaching first.
