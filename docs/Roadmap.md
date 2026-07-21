# Roadmap — Aetheris

## Version 0.1.0 — Project Foundation

### M0–M2

**Status:** Done (docs spine, CLI + init, plugin seam)

## Version 0.2.0 — Generator Depth

**Status:** Done  

- [x] Plugin template roots, templates list, ts-lib/ts-cli, dry-run, config, ADR stubs  

## Version 0.3.0 — Extensibility (safe)

**Status:** Done  

- [x] Declarative hooks (allowlist `log`)  
- [x] Plugin layout specification  
- [x] Optional sha256 integrity  
- [x] Optional interactive description prompt (`--yes`)  
- [x] No dynamic JS plugin execution  

## Version 0.3.1 — DX Polish

**Status:** Done  

- [x] `aetheris doctor` environment/template/plugin checks  
- [x] `aetheris plugins validate`  
- [x] `aetheris init --diff` create/overwrite plan (no write)  

## Explicitly not scheduled

Cloud · Auth · Database product · Dashboard · Billing · AI Chat · Microservices · Remote unsigned packs · Shell plugin hooks  

## Future candidates

- Remote signed packs  
- Content-level diff (not only path create/overwrite)  
- Additional safe declarative hook actions  

## Change process

1. Propose · 2. Update this file · 3. ADR if architectural · 4. Implement  

Last updated: 2026-07-21  
