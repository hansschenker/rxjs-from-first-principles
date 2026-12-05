# Bridge to RxJS

The library is introduced only after the underlying computational problems. This chapter maps first principles to their implementations; it is not a complete operator reference.

## The mental model

An Observable is a description of a delivery relationship, capable of delivering zero or more values and optionally terminating with completion or error. Subscribing establishes a connection. A cold description typically starts independent execution per subscription; a hot producer may already be running. Sharing must be specified explicitly. Unsubscription closes the relationship and invokes teardown; it does not guarantee cancellation of every external operation.

RxJS manages the transportation, coordination and lifecycle of packages. Domain logic is supplied through user functions. Time comes from source activity and scheduling; operators implement time-related policies using timing information and schedulers.

| First principle | RxJS implementation examples |
|---|---|
| Description / deferred execution | Observable, defer |
| Communication protocol | subscribe, next, error, complete, unsubscribe |
| Pointwise transformation | map |
| Selection | filter |
| State evolution | scan |
| State change detection | distinctUntilChanged |
| State derivation | map |
| Combining independent deliveries | merge |
| Latest-value coordination | combineLatest |
| Positional coordination | zip |
| Timing and sampling | delay, debounceTime, sample |
| Grouping | bufferCount, bufferTime |
| Termination policy | take, takeUntil |
| Recovery policy | catchError, retry |
| Distribution and sharing | share, shareReplay, Subject |
| Dynamic computation | mergeMap, switchMap, concatMap, exhaustMap |

## Strategy before operator

Topology → Policy family → Strategy → Parameterization → Operator.

| New work while busy | Strategy | Implementation |
|---|---|---|
| Allow overlap | Concurrent | mergeMap |
| Only latest | Replace previous connection | switchMap |
| Preserve order | Queue | concatMap |
| Ignore while busy | Drop new requests | exhaustMap |

The exact lifecycle behavior matters. For example, switchMap unsubscribes the previous inner connection; aborting a network request requires a cancel-capable producer.

## State evolution and propagation

The state transition function is independent of the execution mechanism.

```ts
import { distinctUntilChanged, map, scan, shareReplay, startWith } from 'rxjs'
import type { Observable } from 'rxjs'

type Action = { type: 'Add' } | { type: 'Remove' }
type State = Readonly<{ quantity: number }>

const initial: State = { quantity: 0 }
const update = (state: State, action: Action): State => {
  const quantity = Math.max(0, Math.min(3,
    state.quantity + (action.type === 'Add' ? 1 : -1)))
  return quantity === state.quantity ? state : { quantity }
}

const createCart = (actions$: Observable<Action>) => {
  const state$ = actions$.pipe(
    scan(update, initial),
    startWith(initial),
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true })
  )
  const price$ = state$.pipe(
    map(state => state.quantity * 25),
    distinctUntilChanged()
  )
  return { state$, price$ }
}
```

The description starts only when connected. While consumers share an active upstream connection, the state computation runs once and distributes snapshots. The initial state is explicitly emitted. Reference equality works here because update returns the same object for unchanged quantity. With refCount true, a non-terminated upstream disconnects when the last subscriber leaves; the state may restart on a later connection. Completed-source replay has different behavior. A durable store needs an explicit lifetime or persistence policy.

This code is illustrative; the docs project does not execute it. For running it separately, install RxJS 7.x and connect an action source.

## The teaching philosophy

Select a strategy. Specialize its behavior. Compose the operators. Connect the description.

The business workflow gives purpose, architecture gives roles, algebra gives composition rules, and operators implement the selected policies.
