# Roadmap — Aetheris

## Shipped

| Version | Theme | Status |
|---------|--------|--------|
| 0.1.0–0.4.1 | Foundation → hardening | Done |
| 0.4.2 | RC remediation (stability contract, CI, pack smoke) | Done |
| 0.4.3 | Foundation completion (framework + default-ts-app) | Done |
| 0.4.4 | Foundation completion (ts-lib + ts-cli + PRD) | Done |
| **0.4.5** | **Canonical default-ts-app tree (.ai sprint · CHANGELOG · LICENSE)** | **Done** |
| **1.0.0** | **Stable CLI surface** | **Ready after dogfood** |

## v1.0 exit criteria (stability only)

- [x] Public supported surface (`docs/COMPATIBILITY.md`)  
- [x] Exit codes (`docs/EXIT_CODES.md`)  
- [x] Pack smoke (`pnpm pack:smoke`)  
- [x] CI + CLI smoke  
- [x] OSS metadata + SECURITY/CONTRIBUTING/RELEASE  
- [x] Engineering foundation docs (coding, testing, deploy, env, risks, glossary, …)  
- [x] Generated `default-ts-app` foundation pack expanded  
- [x] `ts-lib` / `ts-cli` essential foundation packs  
- [x] Living PRD aligned to shipped surface  
- [ ] Tag `v1.0.0` after short dogfood (maintainer)

## Explicitly not scheduled for 1.0

Cloud · Auth · Database product · Dashboard · Billing · AI Chat · Microservices · Remote unsigned packs · Shell/dynamic JS plugins · New CLI product features  

## Future candidates (post-1.0)

- Remote packs with signed manifests  
- `--diff` exit code for “would change”  
- CLI module split  

## Change process

1. Propose · 2. Update this file · 3. ADR if architectural · 4. Implement  

Last updated: 2026-07-21  
