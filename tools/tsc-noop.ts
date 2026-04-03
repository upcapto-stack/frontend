/**
 * Root `tsconfig.json` includes only this file so `tsc -p .` validates the config
 * without applying the repo root's path aliases to every package.
 * Run `pnpm exec tsc --noEmit -p packages/<name>` (or the `type-check` script) per app.
 */
export {}
