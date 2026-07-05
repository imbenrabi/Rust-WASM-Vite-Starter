# Adding a new WASM export to the frontend

This is a procedural guide, not intent-layer context. For the non-obvious rules that govern the integration, see `AGENTS.md` and `FLOW.md` in this directory.

## 1. Export the function from Rust

In `crates/wasm-lib/src/lib.rs`, add a `#[wasm_bindgen]`-compatible function:

```rust
#[wasm_bindgen]
pub fn my_function(name: &str) -> String {
    format!("Hello, {name}!")
}
```

Keep signatures limited to types `wasm-bindgen` can convert across the FFI boundary.

## 2. Rebuild the WASM package

The dev server will rebuild automatically when you save an `.rs` file. For a one-off build:

```sh
wasm-pack build --target web --dev crates/wasm-lib
```

## 3. Import and use it in TypeScript

In `apps/web/src/index.ts`:

```ts
import init, { my_function } from '../../../crates/wasm-lib/pkg/wasm_lib.js';

const main = async () => {
  await init();
  my_function('World');
};

void main();
```

Always `await init()` before calling the exported function.

## 4. Test

- Add Rust unit tests in `crates/wasm-lib/src/lib.rs` and run `cargo test`.
- Add TypeScript unit tests for any pure JS logic in `apps/web/src/**/*.test.ts` and run `pnpm test`.
