/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { defineConfig, type PluginOption } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));
const crateDir = resolve(rootDir, '../../crates/wasm-lib');

/**
 * Vite plugin that rebuilds the wasm-bindgen output with wasm-pack.
 *
 * wasm-pack is invoked in `buildStart` so the generated `pkg/` is ready before
 * Vite resolves the WASM import graph. During development, the source directory
 * is watched and any `.rs` change triggers a rebuild.
 */
function wasmPack(): PluginOption {
  let release = false;

  const build = (): void => {
    execSync(
      `wasm-pack build --target web ${release ? '--release' : '--dev'}`,
      {
        cwd: crateDir,
        stdio: 'inherit'
      }
    );
  };

  return {
    name: 'wasm-pack',
    configResolved(config) {
      release = config.command === 'build';
    },
    buildStart() {
      build();
    },
    configureServer(server) {
      server.watcher.add(resolve(crateDir, 'src'));
      server.watcher.on('change', (file) => {
        if (file.endsWith('.rs')) build();
      });
    }
  };
}

export default defineConfig({
  // Guard prevents wasm-pack from running during vitest runs.
  plugins: process.env.VITEST ? [] : [wasmPack()],
  server: { fs: { allow: [resolve(rootDir, '../..')] } },
  test: { environment: 'node', include: ['src/**/*.test.ts'] }
});
