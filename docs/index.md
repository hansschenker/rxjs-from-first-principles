---
layout: home
hero:
  name: RxJS
  text: From First Principles Thinking
  tagline: Understand the reactive computation model before learning its operators.
  actions:
    - theme: brand
      text: Start the journey
      link: /guide/00-computation-model
    - theme: alt
      text: Foundations architecture
      link: /guide/09-synthesis
    - theme: alt
      text: GitHub
      link: https://github.com/hansschenker/rxjs-from-first-principles
features:
  - title: Values and time
    details: Discover the computational difference between a value, a collection and information arriving over time.
    link: /guide/02-values
  - title: Functional composition
    details: Move from instructions and hidden mutation to explicit logical dependencies.
    link: /guide/03-functions
  - title: State and behavior
    details: Derive state evolution, propagation and the state machine.
    link: /guide/05-machines
  - title: Communication protocols
    details: Separate the exchange of values from the lifecycle of a connection.
    link: /guide/06-protocol
  - title: Signal processing
    details: Discover the reusable strategies for processing information over time.
    link: /guide/07-signals
  - title: From principles to practice
    details: Recognize operators as implementations of computational strategies.
    link: /guide/10-rxjs-bridge
---

## RxJS as a Reactive Computation Model

> **RxJS is the JavaScript implementation of a Reactive Extensions computation model, in which computations are described as composable relationships between typed signals that unfold over time.**

A reactive computation model is the most general perspective we adopt in this course. Its communication protocol explains how information flows; signal processing explains how it is transformed; composition algebra explains how computational relationships are assembled.

We teach the computation model first, the architecture second, computational strategies third, and operators last.

**Learn the model, and the library begins to explain itself.**

[Explore the Reactive Computation Model](./guide/00-computation-model.md).

## The Mountain View

![The mountain of understanding — light-grey Alpine rock, green foothills and the magenta RxJS summit flag](/diagrams/mountain-rxjs.svg)

Learning RxJS is like climbing a mountain. At the bottom we see syntax, individual operators and isolated implementation details. As we climb, patterns and strategies emerge, then architecture, and finally the fundamental principles that connect everything. At the summit we recognize RxJS as a coherent whole.

The individual details have not changed — our perspective has changed.

> **The deeper we investigate the foundations, the higher our perspective becomes.**

## The central question

What fundamental computational problems make a reactive programming library necessary?

We derive the answer from values, functions, causality, state, communication and time. The foundations are intentionally library-independent. This is a teaching progression, not a historical account or a formal proof that one particular library must exist.

Created by Hans Schenker with **ChatGPT (GPT-6.2, OpenAI)** as AI co-author, based on our December 5, 2026 discussion.
