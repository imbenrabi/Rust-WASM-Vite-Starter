.DEFAULT_GOAL := help

.PHONY: help
help:
	@echo "Available targets: install, dev, build, preview, test-rs, test-ts, test, lint-ts, lint-rs, lint, fmt, fmt-check, knip, sentrux-check, sentrux-baseline, clean, ci"

.PHONY: install
install:
	pnpm install

.PHONY: dev
dev:
	pnpm dev

.PHONY: build
build:
	pnpm build

.PHONY: preview
preview:
	pnpm preview

.PHONY: test-rs
test-rs:
	cargo test

.PHONY: test-ts
test-ts:
	pnpm test

.PHONY: test
test: test-rs test-ts

.PHONY: lint-ts
lint-ts:
	pnpm lint

.PHONY: lint-rs
lint-rs:
	cargo clippy --all-targets -- -D warnings

.PHONY: lint
lint: lint-ts lint-rs

.PHONY: fmt
fmt:
	pnpm format
	cargo fmt

.PHONY: fmt-check
fmt-check:
	pnpm format:check
	cargo fmt --check

.PHONY: knip
knip:
	pnpm knip

.PHONY: sentrux-check
sentrux-check:
	sentrux check .
	sentrux gate .

# Local-only: updates the sentrux baseline. Never run in CI because it
# mutates the saved baseline state rather than verifying against it.
.PHONY: sentrux-baseline
sentrux-baseline:
	sentrux gate --save .

.PHONY: clean
clean:
	rm -rf apps/web/dist crates/wasm-lib/pkg target node_modules apps/web/node_modules

# ci runs prerequisites left-to-right in this exact order. build is placed
# before knip and sentrux-check so the project artifacts exist before checks
# that may inspect or depend on the built output.
.PHONY: ci
ci: install lint fmt-check test build knip sentrux-check
