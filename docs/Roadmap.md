# Roadmap — Aetheris

## Version 0.1.0 — Project Foundation

### M0 — Documentation & Decision Spine

**Status:** Done  

- [x] Repository initialized  
- [x] `.ai/` protocol pack  
- [x] `docs/` vision, scope, PRD, architecture, tech stack, security  
- [x] ADR set (0001–0005)  
- [x] Role prompts  
- [x] README + LICENSE  

### M1 — CLI Runtime + `init`

**Status:** Done  

- [x] Package manifest + TypeScript build  
- [x] Composition root + provider ports  
- [x] Commander CLI (`--help`, `--version`)  
- [x] `InitProject` use case  
- [x] Handlebars + `default-ts-app` template  
- [x] Tests (domain + init integration)  
- [x] Smoke verification (`init` writes project foundation)  

### M2 — Plugin Seam

**Status:** Done  

- [x] Plugin interface + local discovery (`plugin.json`)  
- [x] Built-in plugin registration path (`core`)  
- [x] `aetheris plugins list`  
- [x] Docs + tests for plugin loading  

**M2 note:** discovery + list shipped. Plugin template packs are wired into `init` via composite repository (package wins on id collision).

## Version 0.2.x — Generator Depth (in progress)

- [x] Plugin-contributed template roots wired into `ITemplateRepository`  
- [x] `aetheris templates list`  
- [ ] Additional package template packs (e.g. library-only, CLI-only)  
- [ ] Dry-run mode  
- [ ] Config file for defaults  
- [ ] Richer generated Architecture/ADR stubs  

## Version 0.3.x — Extensibility (planned)

- Hook system maturity (`beforeGenerate` / `afterGenerate`)  
- Third-party template layout specification  
- Integrity checks for external packs  

## Explicitly not scheduled

Cloud · Auth · Database product · Dashboard · Billing · AI Chat · Microservices platform  

## Change process

1. Propose  
2. Update this file  
3. ADR if architectural  
4. Implement  

Last updated: 2026-07-21  
