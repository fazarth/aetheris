# Roadmap — Aetheris

## Shipped

| Version | Theme | Status |
|---------|--------|--------|
| 0.1.0 | Foundation (docs, CLI, init) | Done |
| 0.2.0 | Generator depth (templates, dry-run, config) | Done |
| 0.3.0 | Safe extensibility (hooks, layout, integrity) | Done |
| 0.3.1 | DX polish (doctor, validate, path diff) | Done |
| 0.4.0 | Release polish (content diff, hash tool, packaging) | Done |
| **0.4.1** | **Hardening & truth (CA purity, integrity policy, docs)** | **Done** |

### 0.4.1 checklist

- [x] Hash/walk moved to infrastructure (`ITreeHasher`); application ports-only  
- [x] Integrity policy: never include `plugin.json` in maps  
- [x] Doc truth pass (Product-Scope, Architecture, AI rules/context)  
- [x] Single version source: `package.json`  
- [x] Negative security regression tests  
- [x] Dead port surface removed (`IClock` / unused buffer API)  
- [x] CHANGELOG  

## Explicitly not scheduled

Cloud · Auth · Database product · Dashboard · Billing · AI Chat · Microservices · Remote unsigned packs · Shell / dynamic JS plugin hooks  

## Future candidates

- Remote packs with signed manifests  
- Unified interactive wizard (non-secret fields only)  
- Additional safe declarative hook actions  
- CLI module split / `--diff` exit-code contract  

## Change process

1. Propose · 2. Update this file · 3. ADR if architectural · 4. Implement  

Last updated: 2026-07-21  
