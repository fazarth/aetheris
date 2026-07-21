# Roadmap — Aetheris

## Shipped

| Version | Theme | Status |
|---------|--------|--------|
| 0.1.0–0.4.1 | Foundation → hardening | Done |
| **0.4.2** | **RC remediation (stability contract, CI, pack smoke)** | **Done** |
| **1.0.0** | **Stable CLI surface** | **Ready after RC dogfood** |

## v1.0 exit criteria (stability only)

- [x] Public supported surface documented (`docs/COMPATIBILITY.md`)  
- [x] Exit codes documented (`docs/EXIT_CODES.md`)  
- [x] Pack → clean install smoke (`scripts/pack-smoke.sh` / `pnpm pack:smoke`)  
- [x] CI: test + build (Node 20/22)  
- [x] CLI smoke tests against `dist`  
- [x] OSS metadata: repository, bugs, homepage, SECURITY, CONTRIBUTING, RELEASE  
- [x] Feature freeze for 1.0 line (no new product features in RC)  
- [ ] Tag `v1.0.0` after short dogfood (maintainer action)

## Explicitly not scheduled for 1.0

Cloud · Auth · Database · Dashboard · Billing · AI Chat · Microservices · Remote unsigned packs · Shell / dynamic JS plugins · New templates/hooks  

## Future candidates (post-1.0)

- Remote packs with signed manifests  
- `--diff` automation exit code for “would change”  
- CLI module split for maintainability  

## Change process

1. Propose · 2. Update this file · 3. ADR if architectural · 4. Implement  

Last updated: 2026-07-21  
