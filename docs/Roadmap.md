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
- [x] Plugin template packs wired into `init`  

## Version 0.2.0 — Generator Depth

**Status:** Done  

- [x] Plugin-contributed template roots wired into `ITemplateRepository`  
- [x] `aetheris templates list`  
- [x] Additional package template packs (`ts-lib`, `ts-cli`)  
- [x] Dry-run mode (`init --dry-run`)  
- [x] Config file defaults (`aetheris.config.json`)  
- [x] Richer generated Architecture/ADR stubs  

## Version 0.3.0 — Extensibility (safe)

**Status:** Done  

- [x] Declarative hooks (`beforeGenerate` / `afterGenerate`, allowlist `log` only)  
- [x] Third-party / local plugin layout specification (`docs/PLUGIN_LAYOUT.md`)  
- [x] Integrity checks for local plugin packs (optional sha256)  
- [x] Optional interactive description prompt (`--yes` to skip)  
- [x] Explicit rejection of dynamic JS plugin execution  

## Explicitly not scheduled

Cloud · Auth · Database product · Dashboard · Billing · AI Chat · Microservices platform · Remote unsigned packs · Shell plugin hooks  

## Change process

1. Propose  
2. Update this file  
3. ADR if architectural  
4. Implement  

Last updated: 2026-07-21  
