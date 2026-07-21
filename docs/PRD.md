# PRD — Aetheris v0.1

## Summary

Ship a documented, extensible CLI that can generate a production-oriented TypeScript project foundation with AI context and architecture docs.

## Goals

1. Establish an AI-navigable repository for Aetheris itself  
2. Provide `aetheris init <name>` that materializes a default template  
3. Encode architecture as code boundaries (domain / application / infrastructure / CLI)  
4. Leave clear extension points for templates and plugins  

## Non-goals

See [Product-Scope.md](./Product-Scope.md) out-of-scope table.

## Personas

- **Ava** — principal engineer standardizing greenfield starts  
- **Bot** — AI coding agent that must follow `.ai/` rules  

## Requirements

### Functional

| ID | Requirement | Priority |
|----|-------------|----------|
| F1 | CLI exposes `--help` and `--version` | P0 |
| F2 | `init <name>` creates a new project directory from default template | P0 |
| F3 | Generated project includes `.ai/` and `docs/` stubs | P0 |
| F4 | Generated project includes TypeScript package skeleton | P0 |
| F5 | `init` refuses to overwrite non-empty targets unless `--force` | P0 |
| F6 | Project names validated (safe filesystem segment) | P0 |
| F7 | Template variables rendered via Handlebars | P0 |
| F8 | Failures emit actionable CLI errors (non-zero exit) | P1 |
| F9 | Plugin list command (when M2 ships) | P2 |

### Non-functional

| ID | Requirement | Priority |
|----|-------------|----------|
| N1 | Runs on Windows, macOS, Linux (Node LTS) | P0 |
| N2 | Core generate works offline | P0 |
| N3 | Domain logic unit-tested | P0 |
| N4 | `init` covered by integration test in temp dir | P0 |
| N5 | Documentation complete enough for cold AI start | P0 |
| N6 | No secrets required for core flows | P0 |

## UX

```text
$ aetheris init inventory-api
✔ Created inventory-api
  Template: default-ts-app
  Next: cd inventory-api && pnpm install && cat .ai/AI_CONTEXT.md
```

## Acceptance criteria (v0.1)

- [x] Docs spine present  
- [x] `pnpm build` produces runnable CLI  
- [x] `aetheris --version` → current package version (`0.2.0+`)  
- [x] `aetheris init demo` creates expected files  
- [x] `pnpm test` passes  
- [x] Architecture layers respected in `src/`  

## Metrics

- Time-to-first-generated-project < 1 minute after install  
- Zero critical path network calls for `init`  

## Risks

- Template drift vs docs  
- Over-abstracted plugins before value  
- Windows path edge cases  

## Open questions

Resolved defaults for v0.1: package `aetheris`, pnpm, Vitest, ESM, MIT, single package.
