# Contributing to Aetheris

## Read first

1. `.ai/AI_CONTEXT.md`, `.ai/AI_RULES.md`, `.ai/AI_WORKFLOW.md`
2. `docs/Architecture.md`, `docs/Product-Scope.md`, `docs/COMPATIBILITY.md`
3. Relevant ADRs under `docs/ADR/`

## Rules

- Architecture is frozen unless an ADR + approval changes it.
- Do not expand out-of-scope product areas (cloud, auth, DB, dashboard, billing, AI chat, microservices).
- Do not add dynamic JS/shell plugins.
- Prefer maintainability over cleverness.
- Every change: tests + docs as needed + CHANGELOG for user-visible fixes.

## Dev loop

```bash
pnpm install
pnpm test
pnpm build
pnpm aetheris --help
# Release pack smoke (bash; Git Bash on Windows):
pnpm pack:smoke
```

## Pull requests

- Small, focused commits.
- Explain trade-offs in the PR description.
- Keep Windows + Node ≥20 in mind.
