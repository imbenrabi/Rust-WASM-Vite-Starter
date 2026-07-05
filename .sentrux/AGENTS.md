# Sentrux architecture gate

Enforces structural constraints on the repo during `make ci`. It runs _after_ the build step and acts as a regression gate, not a rewrite mandate.

## Key Rules

- Always run `sentrux check .` and `sentrux gate .` together in CI; `check` lints the rules file, `gate` compares the codebase against the saved baseline.
- Refresh the baseline with `sentrux gate --save .` only when files are intentionally added or removed, then commit `.sentrux/baseline.json` alongside those changes.

## Anti-patterns

- Never run `sentrux-baseline` in CI. It mutates the saved baseline instead of verifying against it, which defeats the gate.
- Never add explicit ignore rules for generated directories (`pkg/`, `dist/`, `target/`, `node_modules/`). Sentrux scans `git ls-files`, so gitignored files are already excluded.

## Pitfalls

- The coupling constraint key is `max_coupling_score` with a numeric ceiling. Unknown TOML keys are silently ignored, so a typo like `max_coupling` would no-op rather than error.
- The current baseline ceiling is intentionally high. A failing gate means a _regression_ in coupling, cycles, complexity, or god-file count, not that the existing code is unacceptable.
