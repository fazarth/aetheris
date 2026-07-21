# AI Context — Aetheris

## Project

| Field | Value |
|-------|--------|
| Name | Aetheris |
| Version | 0.4.5 (from package.json) |
| Type | AI Software Engineering Framework (CLI generator) |
| Phase | Canonical generated tree · 1.0 dogfood |
| Milestone | v0.4.5 |
| Architecture | Modular Monolith |
| Backend runtime | Node.js + TypeScript (ESM) |
| CLI | Commander |
| Templates | Handlebars |
| Package manager | pnpm |
| Tests | Vitest |
| Binary | `aetheris` (CLI-only) |

## Goal

Generate production-ready software **foundations** so developers and AI assistants work consistently for years.

## Public contract

`docs/COMPATIBILITY.md` · `docs/EXIT_CODES.md`

## Engineering docs spine

Product: Vision, Product-Scope, PRD  
Architecture: Architecture, ADR/*, Tech-Stack, Coding-Guidelines  
Quality: Testing-Strategy, Security, Known-Limitations, Risk-Register  
Ops: Deployment, Environment, RELEASE  
Meta: Glossary, CURRENT_SPRINT, CURRENT_MILESTONE, Roadmap  
AI: `.ai/*`

## Principles

SOLID · Clean Architecture · Modular Monolith · Provider/Plugin · DI · Convention over Configuration · Documented · ADR for decisions

## Out of scope

Cloud · Auth product · DB product · Dashboard · Billing · AI Chat · Microservices · Dynamic JS/shell plugins · Remote unsigned packs

## Capabilities

- [x] CLI + templates + safe plugins + doctor/diff/hash  
- [x] Stability contract + CI + pack smoke  
- [x] Full engineering foundation docs (framework)  
- [x] Expanded `default-ts-app` foundation documentation pack  
- [x] Essential foundation packs for `ts-lib` and `ts-cli`  
- [ ] Tag v1.0.0 after dogfood  

## Assistant rules

Design first. Domain/application must not import `node:*`. Do not expand 1.0 surface without COMPATIBILITY update.
