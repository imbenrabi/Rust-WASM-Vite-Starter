# wasm-lib Rust crate

Rust source compiled to WebAssembly by `wasm-pack` and consumed by `apps/web`. The crate must simultaneously satisfy `cargo test` on the host target and `wasm-pack build` on `wasm32-unknown-unknown`.

## Key Rules

- Keep `crate-type = ["cdylib", "rlib"]`. `cdylib` is required for `wasm-pack` to produce the WASM module; `rlib` is required so `cargo test` can link the crate on the host target.
- Treat `#[wasm_bindgen]`-exported functions as the public JS API. Their signatures must be compatible with `wasm-bindgen`'s FFI conversions.

## Anti-patterns

- Never assume the host test and WASM build share the same dependency constraints. A crate that compiles for `wasm32-unknown-unknown` may still fail `cargo test` on the host, and vice versa.

## Pitfalls

- `unsafe extern "C"` blocks for imported JS functions (e.g., `alert`) are standard `wasm-bindgen` idioms, not safety bugs to refactor away.
- `wasm-pack` is invoked with `--target web` by the Vite plugin in `apps/web`. The generated JS glue shape is target-specific; changing the target on either side without updating the consumer is a breaking change (see `apps/web/AGENTS.md`).
