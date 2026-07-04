import init, { greet } from '../pkg/rust_wasm_webpack_starter.js';
import { greetingSubject } from './greeting';

/**
 * Initializes the WASM module and calls the generated `greet` export.
 *
 * @returns A promise that resolves once the module is initialized and the
 * greeting call has completed.
 */
const main = async (): Promise<void> => {
  await init();
  greet(greetingSubject());
};

void main();
