# Rust + WASM + Vite Starter

TypeScript frontend served by Vite, backed by a Rust crate compiled to WebAssembly. `wasm-pack` is invoked automatically by a custom Vite plugin, so `make dev` watches both TypeScript and Rust sources.

## Important rules

- Always `await init()` before calling any Rust export from `apps/web/src/index.ts`.
- Do not run `sentrux gate --save .` in CI; baseline refresh is local-only.
- If you change behavior documented in any `AGENTS.md`, update that file in the same PR.

## Commands

| Command                 | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `make install`          | Install pnpm dependencies.                          |
| `make dev`              | Start Vite dev server with Rust watch/rebuild.      |
| `make build`            | Production build + TypeScript type check.           |
| `make preview`          | Preview the production build locally.               |
| `make test`             | Run `cargo test` and Vitest.                        |
| `make lint`             | Run oxlint and Clippy.                              |
| `make fmt`              | Run Prettier and rustfmt.                           |
| `make fmt-check`        | Check formatting without writing.                   |
| `make knip`             | Find unused dependencies and exports.               |
| `make sentrux-check`    | Run the architecture gate.                          |
| `make sentrux-baseline` | Refresh the sentrux baseline locally.               |
| `make clean`            | Remove `dist`, `pkg`, `target`, and `node_modules`. |
| `make ci`               | Full CI pipeline.                                   |

## Architecture

| Path              | Responsibility                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `apps/web`        | Vite + TypeScript frontend. Custom Vite plugin rebuilds the Rust crate on `.rs` changes. |
| `crates/wasm-lib` | Rust crate compiled to WASM via `wasm-pack` and `wasm-bindgen`.                          |
| `.sentrux`        | Architecture-gate configuration and saved baseline.                                      |
| `Makefile`        | Single source of truth for local and CI task orchestration.                              |

## Intent layer

For non-obvious architectural knowledge, see [`AGENTS.md`](AGENTS.md) and its linked child nodes.
