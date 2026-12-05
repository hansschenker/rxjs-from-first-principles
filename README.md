# RxJS — From First Principles Thinking

**Understand the computational problem before learning the library.**

This course reconstructs reactive programming from elementary principles: values in space and time, functional composition, causality, state machines, communication protocols, and signal processing. Only after the foundations do we connect them to RxJS vocabulary and execution policies.

Developed by Hans Schenker with **ChatGPT (GPT-6.2, OpenAI)** as AI co-author and teaching-material contributor, based on our December 5, 2026 first-principles discussion. See [CONTRIBUTORS](CONTRIBUTORS.md).

## RxJS as a Reactive Computation Model

> **RxJS is the JavaScript implementation of a Reactive Extensions computation model, in which computations are described as composable relationships between typed signals that unfold over time.**

A reactive computation model is the most general perspective we adopt in this course. Its communication protocol explains how information flows; signal processing explains how it is transformed; composition algebra explains how computational relationships are assembled.

We teach the computation model first, the architecture second, computational strategies third, and operators last.

**Learn the model, and the library begins to explain itself.**

Read the [opening chapter: The Reactive Computation Model](docs/guide/00-computation-model.md).

## The Mountain View

![The mountain of understanding](docs/public/diagrams/mountain-rxjs.svg)

Learning RxJS is like climbing a mountain: syntax and operators give way to patterns, strategies, architecture and first principles. At the summit we see how the details belong together.

> **The deeper we investigate the foundations, the higher our perspective becomes.**

## Course

| Round | Chapter |
|---|---|
| 0 | [The Reactive Computation Model](docs/guide/00-computation-model.md) |
| 1 | [The first-principles method](docs/guide/01-method.md) |
| 2 | [Values, time and computation](docs/guide/02-values.md) |
| 3 | [Functional programming](docs/guide/03-functions.md) |
| 4 | [Events, actions and state evolution](docs/guide/04-state.md) |
| 5 | [State machines](docs/guide/05-machines.md) |
| 6 | [Communication protocols](docs/guide/06-protocol.md) |
| 7 | [Signals and signal processing](docs/guide/07-signals.md) |
| Next | [Control theory (preview)](docs/guide/08-control.md) |
| Synthesis | [Foundations architecture](docs/guide/09-synthesis.md) |
| Application | [Bridge to RxJS](docs/guide/10-rxjs-bridge.md) |

The [course homepage](docs/index.md) is served with Vite and VitePress. Chapters 2–7 are deliberately library-independent. The course is an edited teaching edition, not a verbatim chat transcript. Diagrams, worked examples, reasoning questions and qualifications retain the session's central insights.

## Run locally

Requires Node.js 22 or a compatible supported Node release.

```sh
npm install
npm run docs:dev
```

Build: `npm run docs:build`. Preview: `npm run docs:preview`.

## Publish

The included GitHub Actions workflow builds on pushes and pull requests. To publish the site, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**, then run the **Documentation** workflow manually from Actions. To opt into publishing on every push to main, set the repository Actions variable `ENABLE_PAGES` to `true`. The configured default public path is `/rxjs-from-first-principles/`; set `DOCS_BASE=/` for a root-domain deployment. A custom domain is not assumed.

## Teaching philosophy

Understand the problem → Discover the principle → Derive the architecture → Select the strategy → Specialize its behavior → Compose the description → Connect the description.

The domain changes. The computational principles remain.
