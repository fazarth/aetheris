# Changelog

All notable changes to Aetheris are documented here.

## 0.4.2 — RC remediation (stability)

### Added (release quality only — no product features)
- `docs/COMPATIBILITY.md` — public 1.0 supported surface + semver policy
- `docs/EXIT_CODES.md` — automation exit codes
- `docs/RELEASE.md` — release checklist including pack smoke
- `SECURITY.md`, `CONTRIBUTING.md`
- GitHub Actions CI (Node 20/22, ubuntu + windows): test + build + CLI smoke
- `scripts/pack-smoke.sh` / `pnpm pack:smoke` — pack → clean install → version/doctor/init dry-run
- CLI smoke tests (`tests/cli-smoke.test.ts`) against `dist` binary

### Fixed
- Generated project initial `version` is `0.0.1` (scaffold version, not Aetheris CLI version)

### Packaging
- `package.json`: `author`, `repository`, `bugs`, `homepage`
- `files` includes SECURITY, CONTRIBUTING, scripts

## 0.4.1 — Hardening & truth

### Fixed / hardened
- Application layer purity: tree hashing via `ITreeHasher` / `NodeTreeHasher`
- Integrity policy: `plugin.json` forbidden in integrity maps
- Single version source: `package.json` via `getAetherisVersion()`
- Documentation truth pass; ADR-0008; security regression tests

## 0.4.0 — Release polish

- Content-aware `init --diff`, `ProjectPlanner`, `plugins hash`, CHANGELOG, prepack

## 0.3.x — Extensibility & DX

- Declarative hooks, PLUGIN_LAYOUT, integrity, doctor, plugins validate

## 0.2.0 — Generator depth

- ts-lib/ts-cli, composite templates, dry-run, config

## 0.1.0 — Foundation

- Docs spine, Clean Architecture CLI, init + default-ts-app
