# Rust + WASM + Vite Starter

A TypeScript frontend that calls a Rust crate compiled to WebAssembly, served by a Vite dev server that rebuilds the Rust side on change. One command watches both TypeScript and Rust.

## Structure

- `apps/web` — the Vite + TypeScript frontend
- `crates/wasm-lib` — the Rust crate compiled to WebAssembly
- repo root — workspace manifests (`Cargo.toml`, `pnpm-workspace.yaml`, `package.json`) and quality tooling config (knip, oxlint, prettier, sentrux)

## Prerequisites

- [rustup](https://rustup.rs/) with the stable toolchain. The `wasm32-unknown-unknown` target is automatically installed via the repo's `rust-toolchain.toml`.
- [wasm-pack](https://rustwasm.github.io/wasm-pack/installer/)
- Node.js >= 26 (an `.nvmrc` is provided) with [corepack](https://nodejs.org/api/corepack.html) enabled so pnpm 11 (pinned via the `packageManager` field in `package.json`) is used automatically
- [sentrux](https://github.com/sentrux/sentrux) for the architecture gate:
  - macOS: `brew install sentrux/tap/sentrux`
  - Linux: `curl -fsSL https://raw.githubusercontent.com/sentrux/sentrux/main/install.sh | sh`
- GNU make

## Quickstart

```sh
pnpm install
make dev
```

Editing `crates/wasm-lib/src/lib.rs` automatically re-runs `wasm-pack` and Vite hot-reloads the result.

## Commands

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `make dev`           | Start the Vite dev server             |
| `make build`         | Build for production and type-check   |
| `make preview`       | Preview the production build locally  |
| `make test`          | Run cargo tests and vitest            |
| `make lint`          | Run oxlint and cargo clippy           |
| `make fmt`           | Run prettier and rustfmt              |
| `make fmt-check`     | Check prettier and rustfmt formatting |
| `make knip`          | Find unused dependencies and exports  |
| `make sentrux-check` | Run the sentrux architecture gate     |
| `make clean`         | Remove generated build artifacts      |
| `make ci`            | Run the full CI pipeline              |

## Quality gates

`make ci` mirrors the GitHub Actions workflow exactly: oxlint, cargo clippy + rustfmt, prettier check, cargo test + vitest, a production build, knip, and sentrux.

sentrux scans git-tracked files only. Whenever files are added or removed (staged or committed), run `make sentrux-baseline` and commit the refreshed `.sentrux/baseline.json` alongside those changes. Only run it for intentional structural changes, not routine edits.
