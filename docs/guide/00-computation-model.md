# 0 · RxJS as a Reactive Computation Model

> **RxJS is the JavaScript implementation of a Reactive Extensions computation model, in which computations are described as composable relationships between typed signals that unfold over time.**

The most general perspective on RxJS is not the library, its operators, or even its communication protocol. It is the way computation itself is organized.

We begin with the model, before deriving its architecture and learning its vocabulary. This is our conceptual teaching definition, not a claim that Reactive Extensions has a single standardized, formally axiomatized computation model.

## 1. The unified conceptual architecture

```text
                    Reactive Computation Model
                              │
          ┌───────────────────┼───────────────────┐
          │                   │                   │
   Communication          Signal             Composition
      Protocol           Processing             Algebra
          │                   │                   │
          └───────────────────┼───────────────────┘
                              │
                     Computational behavior
           Time · State · Concurrency · Cancellation
                   Distribution · Lifecycle
                              │
                             RxJS
                  Implementation in JavaScript
```

| Component | Fundamental question |
| --- | --- |
| Communication protocol | How are typed notifications exchanged? |
| Signal processing | How are values selected, transformed, remembered and coordinated over time? |
| Composition algebra | How can computational descriptions be assembled into larger ones? |
| Computational behavior | When does work occur, what overlaps, what is cancelled, and which execution is shared? |

The domain changes. The computational model remains.

## 2. A hierarchy of perspectives

| Perspective | What it explains |
| --- | --- |
| Computation model | How computation is organized |
| Architecture | How computational components relate |
| Communication protocol | How signals are exchanged |
| Signal processing | How signals are manipulated |
| Composition algebra | How computations are assembled |
| Operators | How computational strategies are expressed |
| Library | How the model is implemented |

These are complementary perspectives, not a rigid formal hierarchy.

## 3. Eight fundamental principles

| Principle | Meaning |
| --- | --- |
| Description | An Observable describes a computational relationship independently of a particular subscription. |
| Communication | A uniform protocol carries typed values and terminal notifications. |
| Reactivity | Notifications drive downstream computation. |
| Transformation | Operators express strategies for selection, transformation, state and coordination. |
| Temporality | Sources produce notifications over time; temporal policies and schedulers determine timing and execution context. |
| Composition | Larger descriptions are built from type-compatible computational relationships. |
| Connection | Subscription activates a relationship; sharing policies determine whether connections use independent or shared execution. |
| Lifecycle | Completion, errors and cancellation define how relationships end and resources are released. |

An ordinary cold Observable starts its execution on subscription. An external hot producer can already be active; connecting to it does not necessarily start the producer.

## 4. From sequence to protocol to signal processing

The Iterator pattern provides the abstraction of a sequence. The Observer pattern supplies push-based notification. Reactive Extensions draws on their duality: a consumer pulls values from an Iterator, whereas an Observable pushes notifications to an Observer.

The communication relationship uses five familiar primitives:

```text
Observable / Producer                       Observer / Consumer

                    ← subscribe
                    ← unsubscribe

                    → next(value)
                    → error(err)
                    → complete()
```

Each connection can receive zero or more next notifications, optionally followed by one terminal notification (error or complete). Cancellation independently closes a connection, without requiring a terminal notification to be sent to the Observer.

A Subject combines the Observable and Observer roles and supports multicasting. It is a specialized distribution component, not a requirement for implementing every Observable.

Signal processing generalizes the transformation of signals to discrete, typed, potentially irregular notifications. Operators need not know the business meaning of a value; user-supplied functions express domain-specific rules. Stateful operators remember information, temporal operators apply timing policies, and higher-order operators manage the lifetime and overlap of inner computations.

## 5. Model and implementation

```text
Reactive Computation Model
       Abstract principles
                │
       Reactive Extensions
       Family of implementations
                │
       ┌────────┼────────┐
     Rx.NET   RxJava    RxJS
```

The model is more general than a particular library or programming language. The implementations share important principles, but their APIs and execution details are not necessarily identical.

## 6. A simple computational example

Consider a search field whose text changes over time. We want to wait until the user stops typing, request matching results, and show only the results of the latest search.

Before naming any operator, identify the computational relationships:

| Question | Strategy |
| --- | --- |
| What flows? | Search terms and result notifications |
| What triggers work? | A term that survives a quiet period |
| What happens to earlier work? | Its inner subscription is closed when a newer term starts a replacement request |
| What is the result? | Notifications from the currently active request |
| How does execution start and end? | Connect to the description; close the connection when the view is disposed |

The corresponding RxJS vocabulary is `debounceTime` and `switchMap`. Closing an inner subscription prevents further delivery through that connection; aborting underlying I/O additionally requires a cancellation-aware source. Sharing would be a separate, explicit policy if multiple consumers need the same execution.

The computation model explains the strategies before the library provides their names.

## 7. The educational consequence

```text
Understand the computation model
                ↓
Understand the architecture
                ↓
Recognize computational strategies
                ↓
Specialize their behavior
                ↓
Compose the operators
                ↓
Connect the description
```

The seven foundation rounds remain intentionally library-independent. The model supplies the destination; the first-principles journey explains how its components arise.

**Learn the model, and the library begins to explain itself.**

Continue to [Chapter 1 — The first-principles method](01-method.md).

---

Developed by Hans Schenker with ChatGPT (GPT-6.2, OpenAI) as AI co-author and teaching-material contributor.
