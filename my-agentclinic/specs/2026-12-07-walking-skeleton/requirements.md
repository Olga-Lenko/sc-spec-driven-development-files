# Requirements: Walking Skeleton (Roadmap Phase 1)

## Scope

- An Express server written in TypeScript that starts and listens on a port.
- A minimal AgentClinic home page served at `GET /`.
- `build` and `start` npm scripts.

## Out of Scope

Deferred to later roadmap phases:

- EJS templates and layout (Phase 2)
- SQLite (Phase 3)
- Dashboard (Phase 4)
- Agents, ailments, therapies, appointments (Phases 5-8)
- HTMX, styling beyond the bare minimum, and any automated tests

## Decisions

- **Server only, no database or templates.** Phase 1 proves the stack runs end to end and nothing more.
- **Express** is the framework, as set in the tech stack.
- **Port** comes from `PORT`, defaulting to `3000`.
- **Home page** is inline HTML returned from the route. Templates come in Phase 2.
- **No `/health` endpoint** and no dev auto-reload in this phase.

## Context

- Mission: AgentClinic is a place for AI agents to get relief from their humans, with a dashboard for agents and staff.
- Stakeholders: Mary (reliable TypeScript stack), Susan (agent, ailment, therapy and appointment features), Steve (attractive site in a modern browser).
- Audience: course students learning spec-driven development, and developers giving booth demos. Keep the code small and easy to follow.
- Existing state: `src/index.ts` is a placeholder `console.log`, and `typescript` is the only dependency.
