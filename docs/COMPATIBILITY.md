# Compatibility & Supported Surface — Aetheris 1.0

This document is the **public stability contract** for Aetheris **v1.0.x**.

Semver policy:

| Change | Version bump |
|--------|----------------|
| Break CLI flags, config keys, plugin layout, or remove package template ids | **MAJOR** |
| Add commands/flags/templates backward-compatibly | **MINOR** |
| Bug fixes, docs, security hardening without contract breaks | **PATCH** |

Node.js: **`>=20`** (Active LTS or newer).

Product form for 1.0: **CLI binary only**. There is **no** supported embeddable library API (`require('aetheris')` / typed exports for application code).

---

## Supported CLI commands

| Command | Purpose |
|---------|---------|
| `aetheris --version` / `-V` | Print version from package.json |
| `aetheris --help` / `-h` | Help |
| `aetheris init <name>` | Generate project foundation |
| `aetheris doctor` | Environment / templates / plugins / config checks |
| `aetheris templates list` | List package + plugin templates |
| `aetheris plugins list` | List loaded plugins |
| `aetheris plugins validate` | Validate loaded plugin descriptors |
| `aetheris plugins hash <pluginDir>` | Print sha256 integrity map (stdout JSON) |

### `init` options (supported)

| Flag | Meaning |
|------|---------|
| `-t, --template <id>` | Template id (default: `default-ts-app` or config) |
| `-d, --directory <path>` | Parent directory |
| `--description <text>` | Project description |
| `-f, --force` | Allow non-empty target |
| `--dry-run` | Plan only; no writes |
| `--diff` | Content-aware create/change/same plan; no writes |
| `-y, --yes` | Skip interactive description prompt |
| `plugins hash --write` | Merge integrity into `plugin.json` (mutates file) |

### Package template ids (supported)

- `default-ts-app`
- `ts-lib`
- `ts-cli`

### Config file (optional)

Path: `./aetheris.config.json` (cwd).

Supported keys:

```json
{
  "template": "default-ts-app",
  "directory": ".",
  "description": "optional"
}
```

CLI flags override config. Unknown keys are ignored.

### Plugin contract

Normative: [`PLUGIN_LAYOUT.md`](./PLUGIN_LAYOUT.md) **version 1.0**.

- Local plugins only (`AETHERIS_PLUGINS_DIR` or `./.aetheris/plugins`)
- No dynamic JS / shell hooks
- Hooks allowlist: `log` only
- Integrity: sha256 map **must not** include `plugin.json`

---

## Exit codes

See [`EXIT_CODES.md`](./EXIT_CODES.md).

---

## Explicitly unsupported (1.0)

- Remote / network template install
- Dynamic plugin JavaScript modules
- Shell post-generate hooks
- Library/embed API stability
- Cloud, auth, database, dashboard product features

Breaking any **supported** surface requires a **major** version and CHANGELOG entry.
