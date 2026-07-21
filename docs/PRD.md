# PRD — Aetheris (living)

Cross-references: [Product-Scope.md](./Product-Scope.md) · [COMPATIBILITY.md](./COMPATIBILITY.md) · [Vision.md](./Vision.md) · [Roadmap.md](./Roadmap.md)

Historical v0.1 acceptance is retained below as provenance. **Authoritative public contract for 1.0:** [COMPATIBILITY.md](./COMPATIBILITY.md).

---

## Summary

Aetheris is an **AI Software Engineering Framework** delivered as a CLI. It generates production-oriented TypeScript foundations (structure, docs, `.ai/` context, architecture spine) so humans and AI assistants stay consistent for years.

## Goals

1. AI-navigable repository for Aetheris itself and for generated projects  
2. `aetheris init <name>` materializes package templates with full foundation docs  
3. Clean Architecture boundaries in the CLI codebase  
4. Safe extension: local plugins, declarative hooks only, integrity policy  
5. Stable public surface suitable for semver 1.0  

## Non-goals

See [Product-Scope.md](./Product-Scope.md). No cloud, auth product, DB product, dashboard, billing, AI chat, microservices, dynamic JS plugins, remote unsigned packs.

## Personas

- **Ava** — principal engineer standardizing greenfield starts  
- **Bot** — AI coding agent that must follow `.ai/` rules  

## Requirements

### Functional (current)

| ID | Requirement | Status |
|----|-------------|--------|
| F1 | `--help` / `--version` | Done |
| F2 | `init <name>` + package templates | Done |
| F3 | Generated projects include `.ai/` + engineering docs | Done |
| F4 | TypeScript package skeleton | Done |
| F5 | Non-empty target requires `--force` | Done |
| F6 | Safe project name segment | Done |
| F7 | Handlebars templates | Done |
| F8 | Coded errors + exit codes | Done |
| F9 | `plugins list\|validate\|hash` | Done |
| F10 | `templates list`, `doctor`, dry-run, `--diff` | Done |
| F11 | Config file defaults | Done |
| F12 | Declarative hooks (`log`) + integrity (no plugin.json self-hash) | Done |

### Non-functional

| ID | Requirement | Status |
|----|-------------|--------|
| N1 | Windows / macOS / Linux, Node ≥ 20 | Done |
| N2 | Core generate offline | Done |
| N3 | Domain + integration + CLI smoke tests | Done |
| N4 | Cold AI start via docs spine | Done |
| N5 | No secrets for core flows | Done |
| N6 | Pack install smoke path | Done |

## UX

```text
$ aetheris init inventory-api --yes
✔ Created inventory-api
  Template: default-ts-app
  Next: cd inventory-api && pnpm install && cat .ai/AI_CONTEXT.md

$ aetheris init knowledge-os -d E:/Kerjaan/Code/Live --yes
# name is single segment; parent via --directory
```

## Acceptance (1.0 readiness)

- [x] Docs spine + COMPATIBILITY + foundation completion  
- [x] All three package templates produce usable foundations  
- [x] `pnpm test` + `pnpm build` + pack smoke  
- [ ] Maintainer dogfood + tag `v1.0.0`  

## Metrics

- Time-to-first-generated-project < 1 minute after install  
- Zero critical path network calls for `init`  

## Risks

See [Risk-Register.md](./Risk-Register.md).
