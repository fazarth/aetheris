# AI Context — Aetheris

## Project

| Field | Value |
|-------|--------|
| Name | Aetheris |
| Version | 0.4.1 (from package.json) |
| Type | AI Software Engineering Framework (CLI generator) |
| Phase | Hardening & truth |
| Milestone | v0.4.1 |
| Architecture | Modular Monolith |
| Backend runtime | Node.js + TypeScript (ESM) |
| CLI | Commander |
| Templates | Handlebars |
| Package manager | pnpm |
| Tests | Vitest |
| Binary / package | `aetheris` |

## Goal

Build an extensible CLI framework capable of generating enterprise-grade software foundations optimized for AI-assisted development.

## What Aetheris standardizes

- Project structure
- Documentation
- Architecture
- Coding standards
- AI context (`.ai/`)
- Development workflow

## Principles (always)

1. SOLID  
2. Clean Architecture  
3. Modular Monolith  
4. Provider Pattern  
5. Plugin Architecture  
6. Dependency Injection  
7. Convention over Configuration  
8. Everything is extensible  
9. Everything is documented  
10. Every decision has an ADR  

## Design philosophy

- Simple for users  
- Flexible for developers  
- Extensible for the future  
- Readable over clever  
- Maintainability over shortcuts  
- Architecture before implementation  

## Coding philosophy

- Never hardcode  
- Never duplicate  
- Never break architecture  
- Never introduce technical debt intentionally  
- Always explain trade-offs  
- Always update documentation  
- Always update roadmap  

## Out of scope (current)

- Cloud
- Authentication
- Database
- Dashboard
- Billing
- AI Chat
- Microservices
- Dynamic JS / shell plugins
- Remote unsigned packs

## Source layout

```
src/domain
src/application
src/infrastructure
src/interfaces/cli
src/plugins
src/composition
templates/
tests/
examples/
```

## Priority for any AI session

1. `.ai/`  
2. `docs/`  
3. `README.md`  
4. Then code  

## Current capabilities (track as shipped)

- [x] Documentation spine (`.ai`, `docs`, ADR, prompts)
- [x] CLI bootstrap (`--help`, `--version` from package.json)
- [x] `aetheris init` + package templates `default-ts-app`, `ts-lib`, `ts-cli`
- [x] Plugin discovery, composite templates, declarative hooks (`log`)
- [x] Integrity (sha256, exclude `plugin.json`) + `plugins hash`
- [x] Config, dry-run, content-aware `--diff`
- [x] `doctor`, `plugins validate`
- [x] Application layer free of Node platform imports (v0.4.1)
- [ ] Remote signed packs (future)

## Notes for assistants

You are not a code generator. Act as Principal Architect + Senior engineers + Security + Reviewer. Design first; implement only when architecture is clear and approved.
**Domain and application must not import `node:*` APIs.**
