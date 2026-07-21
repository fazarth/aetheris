# AI Context — Aetheris

## Project

| Field | Value |
|-------|--------|
| Name | Aetheris |
| Version | 0.4.2 (from package.json) |
| Type | AI Software Engineering Framework (CLI generator) |
| Phase | RC remediation → 1.0 readiness |
| Milestone | v0.4.2 / RC |
| Architecture | Modular Monolith |
| Backend runtime | Node.js + TypeScript (ESM) |
| CLI | Commander |
| Templates | Handlebars |
| Package manager | pnpm |
| Tests | Vitest |
| Binary / package | `aetheris` (CLI-only; no library API promise) |

## Goal

Build an extensible CLI framework capable of generating enterprise-grade software foundations optimized for AI-assisted development.

## Public contract

See `docs/COMPATIBILITY.md` and `docs/EXIT_CODES.md` before changing CLI, config, templates, or plugins.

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

## Out of scope

- Cloud, Authentication, Database, Dashboard, Billing, AI Chat, Microservices  
- Dynamic JS / shell plugins  
- Remote unsigned packs  

## Source layout

```
src/domain · application · infrastructure · interfaces/cli · plugins · composition
templates/ · tests/ · examples/ · docs/ · .ai/
```

## Priority for any AI session

1. `.ai/`  
2. `docs/` (especially COMPATIBILITY)  
3. `README.md`  
4. Then code  

## Capabilities (shipped)

- [x] Docs spine + ADRs + COMPATIBILITY / EXIT_CODES / RELEASE  
- [x] CLI: init, doctor, templates list, plugins list/validate/hash  
- [x] Dry-run, content-aware --diff, config file, --yes  
- [x] Safe plugins (declarative log hooks, integrity exclude plugin.json)  
- [x] Application free of Node platform imports  
- [x] CI + CLI smoke tests + pack smoke script  
- [ ] Tag v1.0.0 after dogfood (maintainer)

## Notes for assistants

Design first. **Domain and application must not import `node:*` APIs.**  
Do not expand 1.0 surface without updating COMPATIBILITY.md.
