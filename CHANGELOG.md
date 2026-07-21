# Changelog

All notable changes to Aetheris are documented here.

## 0.4.1 — Hardening & truth

### Fixed / hardened
- Application layer purity: tree hashing via `ITreeHasher` / `NodeTreeHasher` (no Node imports in application)
- Integrity policy: `plugin.json` forbidden in integrity maps; discovery rejects self-hash
- Single version source: CLI/doctor read `package.json` via `getAetherisVersion()`
- Removed unused `IFileSystem.readFileBuffer` / dead `IClock` docs surface
- Documentation truth pass (Product-Scope, Architecture, AI rules/context)
- Security regression tests (integrity traversal, plugin.json ban, template path traversal)

### Docs
- ADR-0008 hardening purity & integrity policy
- PLUGIN_LAYOUT integrity examples corrected

## 0.4.0 — Release polish

### Added
- Content-aware `init --diff` (`create` / `change` / `same`)
- Shared `ProjectPlanner` (DRY plan/render path)
- `plugins hash [dir]` (+ optional `--write`) for sha256 integrity maps
- `CHANGELOG.md`, packaging `prepack` gate

### Security
- Diff and hash tools never execute plugin code
- Integrity generation uses path-safe relative keys

## 0.3.1 — DX polish

- `aetheris doctor`
- `aetheris plugins validate`
- Path-level `init --diff` (superseded by content-aware plan in 0.4.0)

## 0.3.0 — Safe extensibility

- Declarative hooks (allowlist `log` only)
- Plugin layout specification (`docs/PLUGIN_LAYOUT.md`)
- Optional sha256 integrity verification
- Interactive description prompt (`--yes` to skip)
- Explicit rejection of dynamic plugin JS

## 0.2.0 — Generator depth

- Package templates `ts-lib`, `ts-cli`
- Plugin template packs in composite repository
- `templates list`, dry-run, `aetheris.config.json`, richer ADR stubs

## 0.1.0 — Foundation

- Docs spine (`.ai/`, `docs/`, ADRs, prompts)
- Clean Architecture CLI with Commander + Handlebars
- `init` + `default-ts-app`
