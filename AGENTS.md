# AGENTS.md

`@strong-bee/browser-location` — dependency-free TypeScript browser library (Geolocation/Permissions/Navigator/Screen/Intl). Source in `src/`, tests in `tests/`, built output in `dist/` (do not edit `dist/` by hand).

## Commands

```bash
npm install          # first-time setup
npm run typecheck    # tsc --noEmit
npm test             # vitest run (jsdom env, tests/**/*.test.ts)
npm run test:watch   # single file: npx vitest run tests/geo.test.ts
npm run build        # tsup -> dist/ (ESM + CJS + d.ts)
```

Order before publishing/committing build output: `typecheck -> test -> build` (same as `prepublishOnly`). No lint/format scripts exist.

## Conventions that bite

- **Strict TS flags on**: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`. Optional fields must be assigned explicitly (e.g. `null`), not omitted — see `LocationResult` usage in `tests/geo.test.ts`.
- **Public API is a flat barrel**: everything exported from `src/index.ts` via `export *`. New modules must be re-exported there or they are unreachable.
- **Tests import from `../src`, not `dist`** — no build needed to run tests.
- **No browser API calls at import time**; `getLocation()`/`watchLocation()` may trigger the native permission prompt — never call them in module top-level or during SSR.
- GeoJSON uses `[longitude, latitude]` order (test asserts this).
- Errors are `LocationError` with codes `PERMISSION_DENIED | POSITION_UNAVAILABLE | TIMEOUT | UNSUPPORTED | UNKNOWN` — see `src/errors.ts`.
- Unavailable browser metadata is returned as `null`/`unsupported`, never thrown; feature-detect everything.
- `package.json` `files` only ships `dist`, `README.md`, `LICENSE` — examples/html files are not published.
