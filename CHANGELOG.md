# Changelog

All notable changes to Aetheris are documented here.

## 0.4.5 — Canonical generated project tree

### Changed (`default-ts-app` only)
- `CURRENT_SPRINT.md` lives under `.ai/` (not `docs/`)
- Removed `docs/CURRENT_MILESTONE.md` from generated tree
- Added generated `CHANGELOG.md` and `LICENSE`
- README / AI_CONTEXT / Roadmap links match canonical layout

### Notes
- No CLI feature changes
- `ts-lib` / `ts-cli` remain leaner packs by design

## 0.4.4 — Foundation completion (all package templates)

### Added (documentation only)
- Essential foundation docs for `ts-lib` and `ts-cli` (coding, tech-stack, testing, security, vision, roadmap, limitations, contributing, AI checklist)
- `ts-cli` Environment.md; PRD living document aligned to 1.0 surface
- Generator tests assert foundation files on lib/cli templates

### Notes
- No CLI feature changes; architecture frozen

## 0.4.3 — Foundation completion (docs)

### Added (documentation only — no product features)
- Framework docs: Coding-Guidelines, Testing-Strategy, Deployment, Environment
- Known-Limitations, Risk-Register, Glossary, CURRENT_SPRINT, CURRENT_MILESTONE
- Expanded Security.md with generated-app baseline (authz, secrets, OWASP-oriented)
- Tech-Stack.md rewritten as decision record (why / alternatives / migration)
- `default-ts-app` template foundation pack: PRD, Tech-Stack, Coding-Guidelines, Security, Testing-Strategy, Deployment, Environment, Known-Limitations, Risk-Register, Glossary, CURRENT_*, CONTRIBUTING, AI_CHECKLIST, AI_REVIEW

### Notes
- Architecture and CLI feature surface unchanged
- Generated projects receive a complete engineering spine suitable for long-lived AI-assisted work

## 0.4.2 — RC remediation (stability)

- COMPATIBILITY, EXIT_CODES, RELEASE, SECURITY, CONTRIBUTING
- CI, pack-smoke, CLI smoke tests, package metadata
- Scaffold version `0.0.1`

## 0.4.1 — Hardening & truth

- ITreeHasher purity, integrity exclude plugin.json, version from package.json

## 0.4.0 — Release polish

- Content-aware `--diff`, `plugins hash`, ProjectPlanner

## 0.3.x — Extensibility & DX

- Declarative hooks, PLUGIN_LAYOUT, doctor, validate

## 0.2.0 — Generator depth

- ts-lib/ts-cli, dry-run, config

## 0.1.0 — Foundation

- Docs spine, Clean Architecture CLI, init
