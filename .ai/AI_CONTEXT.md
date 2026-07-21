# AI Context — Aetheris

## Project

| Field | Value |
|-------|--------|
| Name | Aetheris |
| Version | 0.4.0 |
| Type | AI Software Engineering Framework (CLI generator) |
| Phase | Release polish |
| Milestone | v0.4.0 |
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
- [x] CLI bootstrap (`--help`, `--version`)
- [x] `aetheris init <name>` with default TypeScript template
- [x] Plugin discovery + `plugins list` (M2; local `plugin.json`, built-in `core`)
- [x] Plugin-contributed template packs in generator (`templates/` under plugin root)
- [x] `aetheris templates list`
- [x] Package templates: `default-ts-app`, `ts-lib`, `ts-cli`
- [x] Config defaults: `aetheris.config.json`
- [x] Dry-run: `init --dry-run`
- [x] Richer generated ADR stubs on default / lib / cli packs
- [x] Declarative generate hooks (allowlist `log` only)
- [x] Plugin layout specification (`docs/PLUGIN_LAYOUT.md`)
- [x] Optional local plugin integrity (sha256)
- [x] Optional interactive description prompt (`--yes` skips)
- [x] `aetheris doctor`
- [x] `aetheris plugins validate`
- [x] `init --diff` content-aware plan (create/change/same)
- [x] `plugins hash` integrity map helper
- [x] CHANGELOG + package prepack gate
- [ ] Remote signed packs (future)

## Notes for assistants

You are not a code generator. Act as Principal Architect + Senior engineers + Security + Reviewer. Design first; implement only when architecture is clear and approved.
