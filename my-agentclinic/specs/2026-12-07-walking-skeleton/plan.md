# Plan: Walking Skeleton (Roadmap Phase 1)

Guidance: [mission](../mission.md), [tech stack](../tech-stack.md).

## 1. Setup

1. Install `express` as a dependency.
2. Install `@types/express` and `@types/node` as dev dependencies.
3. Confirm `tsconfig.json` strict mode and `outDir: dist` still fit.

## 2. Minimal server

1. Replace the placeholder in `src/index.ts` with an Express app.
2. Read the port from `process.env.PORT`, defaulting to `3000`.
3. Start listening and log the URL to the console.

## 3. Minimal AgentClinic home page

1. Add a `GET /` route that returns a small HTML page.
2. The page shows the AgentClinic name and a one-line tagline from the mission ("a place for AI agents to get relief from their humans").
3. Use plain inline HTML only. No EJS, HTMX, or CSS framework yet; those arrive in later phases.
4. Include `<!doctype html>`, `lang`, and a viewport meta tag so it renders properly in a modern browser.

## 4. Scripts

1. Keep `build` as `tsc`.
2. Add `start` to run `node dist/index.js`.

## 5. Verify

1. Run `npm run build` and fix any strict-mode TypeScript errors.
2. Check each item in [validation.md](./validation.md).
