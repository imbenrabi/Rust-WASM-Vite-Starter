# CI / Make pipeline flow

Ordered sequence run by `make ci`. The order is enforced by the Makefile dependency list, but the rationale for some placements is not obvious from the commands alone.

## Prerequisites for `make ci`

`make ci` does not install the Rust/WebAssembly toolchain or the architecture gate itself. A working run requires these to be present already:

- Rust stable toolchain with the `wasm32-unknown-unknown` target (`rust-toolchain.toml`).
- `wasm-pack`.
- `sentrux`.
- pnpm and Node.js (see `.nvmrc` and `package.json`).

The GitHub Actions workflow installs them explicitly (`.github/workflows/ci.yml`); local machines must provide them separately.

## `make ci`

1. `install` — install pnpm dependencies.
2. `lint-ts` — run oxlint. Fail-fast for TS correctness issues.
3. `lint-rs` — run `cargo clippy --all-targets -- -D warnings`. Fail-fast for Rust issues.
4. `fmt-check` — verify Prettier and rustfmt formatting.
5. `test` — run `cargo test` and `pnpm test`. Cheaper than the full production build.
6. `build` — production Vite build. Generates `apps/web/dist` and refreshes `crates/wasm-lib/pkg`.
7. `knip` — check for unused dependencies and exports.
8. `sentrux-check` — run the architecture gate against the saved baseline.

## Why `build` precedes `knip` and `sentrux-check`

`build` is placed before the final two checks because they may inspect or depend on built artifacts existing. Running them against a fresh checkout without a prior build would give incomplete or misleading results.

## Baseline refresh

Baseline rules are owned by `.sentrux/AGENTS.md`. In short: refresh locally only, commit the updated `.sentrux/baseline.json`, and never run the refresh step in CI.
