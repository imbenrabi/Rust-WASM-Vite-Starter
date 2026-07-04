import { describe, it, expect } from 'vitest';
import { greetingSubject } from './greeting';

describe('greetingSubject', () => {
  it('returns the WASM greeting subject', () => {
    expect(greetingSubject()).toBe('Hello from WASM');
  });
});
