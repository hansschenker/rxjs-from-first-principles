# 8 · Control theory — preview

> Proposed next round, not a completed analysis from the original session.

Signal processing investigates how information is transformed. Control theory investigates how information can be used to influence system behavior.

```text
Desired state ─> Controller ── action ──> System
                     ▲                      │
                     └──── Measurement ◀───┘
```

A thermostat observes measured temperature, compares it with a desired temperature and commands heating or cooling. A controller may have state, such as hysteresis, so that small fluctuations do not repeatedly switch heating on and off.

The environment's response is observed as a subsequent event. A command is an intention, not proof of the result.

## Questions for the next investigation

How do desired and actual states differ? When does feedback create regulation rather than an uncontrolled cycle? How do delay, sampling, disturbances, hysteresis and stability affect behavior? How do we keep effects at explicit boundaries?

Not every feedback loop is a control system; stability requires assumptions about the plant, controller, delays and environment. This chapter is a short invitation to a future round.

**Next:** [Synthesize the foundations](09-synthesis.md).
