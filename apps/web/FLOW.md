# apps/web control flow

Ordered sequences with non-obvious consequences for the Vite + WASM integration.

## Dev server startup

1. `vite dev` loads `vite.config.ts`.
2. `configResolved` sets `release = false`.
3. `buildStart` runs `wasm-pack build --target web --dev`.
4. `pkg/` is generated/updated.
5. Vite resolves the import graph, including `../../../crates/wasm-lib/pkg/wasm_lib.js`.
6. Dev server starts.

If step 3 fails, startup crashes because `execSync` throws synchronously.

## Rust source change during dev

1. Vite watcher sees a `.rs` file change under `crates/wasm-lib/src`.
2. The plugin reruns `wasm-pack build --target web --dev`.
3. Generated `pkg/` files update.
4. Vite HMR reloads the module.

`Cargo.toml` changes do not trigger this sequence. The dev server must be restarted, or an `.rs` file must be edited, to pick up dependency/feature changes.

## Production build

1. `vite build` loads config.
2. `configResolved` sets `release = true`.
3. `buildStart` runs `wasm-pack build --target web --release`.
4. Vite bundles the app and emitted WASM into `apps/web/dist`.

## Vitest run

1. `process.env.VITEST` is set.
2. The plugins array is empty, so the `wasm-pack` plugin is never loaded.
3. Tests run in Node without building or loading WASM.
