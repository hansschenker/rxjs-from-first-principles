# 7 · Signals and signal processing

The communication protocol explains how information travels. Signal processing explains how information is transformed as it travels.

## Signal: information with a temporal dimension

A value belongs to a domain A. A continuous-time signal is commonly modeled as x(t), defined over continuous time. A discrete-time signal is indexed by discrete steps, often obtained by uniform sampling. An event sequence is an ordered sequence of occurrences (t₁,a₁), (t₂,a₂), ... whose values may arrive irregularly, synchronously or asynchronously.

An event sequence need not define a value at every instant. Two occurrences can even share a timestamp, so ordering matters. It can carry arbitrary typed information, not only numeric samples.

## A signal-processing system

![Signal processing architecture](/diagrams/signal.svg)

| Role | Responsibility |
|---|---|
| Source | Generate information |
| Processor | Transform information |
| Filter | Select or attenuate information |
| Combiner | Combine signals |
| Distributor | Route information |
| Buffer | Retain previous information |
| Time reference | Supply timing or sampling triggers |
| Sink | Consume information |
| Feedback | Influence subsequent processing |

Signal processing, communications and control engineering overlap; these roles are a pedagogical abstraction, not a claim that every physical signal system uses every role.

## Processing strategies

```text
Input          1   2   3   4   5
Transform      2   4   6   8  10
Select even    ·   2   ·   4   ·
Accumulate     1   3   6  10  15
```

| Strategy | Example |
|---|---|
| Transformation | Double each value |
| Selection | Pass only even values |
| Delay | Deliver each value later |
| Sampling | Read the latest available value when triggered |
| Accumulation | Running sum |
| Grouping | Collect values in pairs; decide what to do with the final partial group |
| Combination | Coordinate multiple inputs |
| Distribution | Route to multiple consumers |

The dot in the diagram represents **no delivery**, not a delivered null. A conditional event filter is not the same operation as a frequency-selective DSP filter. Likewise, a sampled latest event is not identical to ideal continuous-time sampling. The analogy is about shared processing responsibilities.

## Stateless and stateful processors

A memoryless transformation has yₙ = f(xₙ). A causal stateful processor has (sₙ₊₁, yₙ) = f(sₙ, xₙ). A processor may produce no output or several outputs per input. A time-dependent processor may also react to clock signals.

| Processor | Memory |
|---|---|
| Amplification / pointwise transformation | None |
| Predicate selection | None if based solely on current value |
| Consecutive duplicate elimination | Previous value |
| Moving average | Recent values or equivalent sufficient state |
| Accumulation | Accumulated result |
| Grouping | Retained group |
| Delay | Pending values plus timing information |

We have independently arrived at the State Machine model from signal processing.

## A moving average

For a trailing window of N samples, calculate the mean of the available most recent N values. A larger window commonly smooths rapid fluctuations at the cost of temporal responsiveness. An irregular event sequence averaged by count is not the same as a time-weighted average.

```ts
const mean = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0) / values.length

const movingAverage = (size: number, values: readonly number[]) => {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size must be a positive integer')
  }
  return values.map((_, i) =>
    mean(values.slice(Math.max(0, i - size + 1), i + 1))
  )
}
// movingAverage(3, [1, 4, 7, 10]) → [1, 2.5, 4, 7]
```

This array example computes a causal trailing average on already available samples. An incremental implementation retains a sliding window and evaluates when samples arrive. Window size is a parameterization, not a new strategy.

## Composition and protocols

F: Signal(A) → Signal(B) and G: Signal(B) → Signal(C) compose into G ∘ F, a signal processor from A to C. The value domain can change without changing the processing architecture.

```text
       connection / cancellation  ←──────────
Source ─── values ──> Processor ─── values ──> Sink
       completion / failure     ──────────→
                 ↑ Time reference
```

The protocol need not understand payload semantics; the processor need not own the external connection. Classical DSP does not inherently require explicit lifecycle or terminal failure messages. Those are additional general-computation capabilities.

**Exercise:** For inputs [1, 2, 3, 4, 5], sketch selection then accumulation, and accumulation then selection. Do the two compositions commute?

**Answer:** No. Select evens then sum gives 2, 6; sum then select evens gives 6, 10.

**Takeaway:** Generalized signal processing transforms arbitrary information over time; a protocol governs its exchange; a state machine determines remembered behavior.
