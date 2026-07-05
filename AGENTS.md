# Project Intent Layer

Sparse hierarchy of `AGENTS.md` files that capture architectural invariants, failure modes, and non-obvious coupling that the code alone does not reveal.

## Design principles

- **Progressive disclosure** — start with the minimum high-signal context; drill down via child links.
- **Token efficiency** — every file stays under 600 words. If a fact is obvious from reading the code, delete it.
- **Hierarchical loading** — when an `AGENTS.md` is pulled into context, all ancestors load first.
- **LCA placement** — shared knowledge lives at the Lowest Common Ancestor that covers every affected path. Cross-reference siblings with `(see path/to/AGENTS.md)` instead of duplicating.
- **Root-only bootstrap** — project-wide setup, commands, and overview live only in the root `CLAUDE.md`; area nodes link back rather than duplicate.

## Maintenance rules

1. If you change behavior documented in an `AGENTS.md`, update that file in the same PR.
2. If you add a major directory with distinct concerns, add an `AGENTS.md` and wire it into the parent and the navigation table below.
3. Do not create summary documents. This layer is the summary.

## Authoring constraints

- One file per semantic boundary, not per folder.
- No intra-file redundancy: a fact appears in exactly one section. Use **Key Rules** for positive guidance and **Anti-patterns** for negative guidance.
- No procedural or how-to content inside `AGENTS.md`. Teaching material goes in a co-located `GUIDE.md`.
- Intermediate nodes include a **Deeper Context** section with downlinks. Leaves do not.

## Control flow scoring rubric

Use this to decide whether a sequence belongs in an `AGENTS.md`, a `FLOW.md`, or nowhere.

| Points | Criterion                                             |
| ------ | ----------------------------------------------------- |
| +0     | Pure procedural step — derivable from the code.       |
| +1     | Ordering dependency the code enforces.                |
| +2     | Non-obvious ordering the code does **not** enforce.   |
| +1     | Failure blast radius exceeds the immediate operation. |
| +1     | Side effect an agent would not expect.                |
| +1     | Environment-dependent behavior that is not obvious.   |

| Score | Action                                                  |
| ----- | ------------------------------------------------------- |
| 0–1   | Delete — the code says it.                              |
| 2     | Keep the gotcha as a one-line pitfall in `AGENTS.md`.   |
| 3–4   | Extract to `FLOW.md` and reference it from `AGENTS.md`. |
| 5     | Keep inline in `AGENTS.md` anti-patterns or pitfalls.   |

## Navigation table

| Node                                                     | Non-obvious knowledge                                                                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`apps/web/AGENTS.md`](apps/web/AGENTS.md)               | WASM import contract, Vite plugin lifecycle, `VITEST` guard, dev/release build selection, `fs.allow` dependency. |
| [`apps/web/FLOW.md`](apps/web/FLOW.md)                   | Dev server startup, Rust-file watch rebuild, production build, and Vitest control sequences.                     |
| [`crates/wasm-lib/AGENTS.md`](crates/wasm-lib/AGENTS.md) | `cdylib` + `rlib` crate-type rationale, host-test vs. WASM-target constraints, `unsafe extern "C"` pattern.      |
| [`.sentrux/AGENTS.md`](.sentrux/AGENTS.md)               | Git-tracked-only scanning, `max_coupling_score` key-name trap, local-only baseline refresh.                      |
| [`FLOW.md`](FLOW.md)                                     | `make ci` step order and why `build` precedes `knip` and `sentrux-check`.                                        |

For project commands, architecture overview, and quick links, see [`CLAUDE.md`](CLAUDE.md).
