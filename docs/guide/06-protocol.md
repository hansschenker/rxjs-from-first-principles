# 6 · Communication protocols

The State Machine explains how a computational participant behaves. The Communication Protocol explains how participants exchange information and participate in a larger system.

## Pull and push: who takes the initiative?

```text
Pull
Producer <── request next ── Consumer
Producer ─── deliver value ─> Consumer

Push (once connected)
Producer ─── deliver value ─> Consumer
```

| Pull | Push |
|---|---|
| Consumer initiates individual transfer | Producer initiates individual transfer |
| Demand | Availability |
| Give me the next value | Here is the next value |

Neither implies synchronous or asynchronous execution. An asynchronous pull and a synchronous push are both possible. A push consumer may still initiate or terminate the communication relationship.

## A bidirectional protocol

![The communication protocol](/diagrams/protocol.svg)

Two directions have different responsibilities: connection control flows toward production; values and terminal notifications flow toward consumption. Failure and successful completion are alternative terminal outcomes, not a pair of sequential messages.

A useful push communication grammar is: zero or more value deliveries, followed optionally by a terminal success or failure. The connection may instead remain active indefinitely, or be cancelled by the consumer. Once terminated or cancelled, no subsequent notifications may be delivered to that connection.

## The connection has its own state machine

```text
Dormant ── connect ──> Active ── complete ──> Completed
                          │ ├── fail ──────> Failed
                          │ └── cancel ────> Cancelled
                          └── deliver ─────> Active
```

This is a model of one communication relationship. A fresh connection creates a new lifecycle rather than reopening an already terminated instance.

| Domain machine | Communication machine |
|---|---|
| Business state | Connection state |
| Business actions | Protocol signals |
| Domain rules | Lifecycle rules |
| Business results | Deliveries and terminal outcomes |

The communication machine does not care whether the payload is a number, temperature, customer or state snapshot.

Cancellation closes a particular connection. Whether underlying production stops depends on resource ownership, teardown and sharing. Cancellation is not a success or failure notification.

## Sequence abstraction

The sequence makes minimal assumptions about the data structure, domain or duration: zero, one, many, or potentially unbounded deliveries. Ordering, termination and delivery behavior are more important than the meaning of the payload.

## Description versus execution

```text
One description ─┬─> Execution A ─> Consumer A
                 └─> Execution B ─> Consumer B

One description ──> Shared execution ─┬─> Consumer A
                                      └─> Consumer B
```

Sharing a description does not imply sharing an execution. Nor does sharing an execution imply replaying previous values. When should production begin? What does a late arrival see? What happens when the final consumer leaves? These are policy choices.

## Higher-order computation and concurrency

If a computation can be represented as a value, a computation can produce another computational description. New input can create new work during execution. When new work arrives while previous work is active, four elementary policies become visible: overlap, replace, queue, or ignore while busy. Replacing a connection only stops underlying work if it supports cancellation.

**Exercise:** Draw the protocol messages for a consumer receiving two values and cancelling before the third. Then add a second consumer sharing the producer. What can safely be stopped?

**Takeaway:** Standardize the communication of values, not their meaning. Internal behavior, connection lifecycle and execution ownership are separate responsibilities.
