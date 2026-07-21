# Environment — Aetheris

Cross-references: [Deployment.md](./Deployment.md) · [COMPATIBILITY.md](./COMPATIBILITY.md) · [Security.md](./Security.md) · `aetheris.config.example.json`

---

## Required software

| Tool | Version | Role |
|------|---------|------|
| Node.js | ≥ 20 | Runtime |
| pnpm | 9.x (see `packageManager`) | Install / scripts |
| Git | any recent | Version control |
| bash | for `pnpm pack:smoke` | Pack smoke (Git Bash on Windows) |

---

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `AETHERIS_PLUGINS_DIR` | No | Override local plugins root (absolute or relative, resolved) |
| `PATH` | Yes | Must resolve `node` (and `aetheris` after global install) |
| `CI` | No | Set by CI; interactive prompts skip when non-TTY |

Core commands do **not** require API keys, cloud credentials, or database URLs.

---

## Project-local config

Optional file in **process cwd**:

`aetheris.config.json`

```json
{
  "template": "default-ts-app",
  "directory": ".",
  "description": "optional default description"
}
```

CLI flags override config. See [COMPATIBILITY.md](./COMPATIBILITY.md).

Example committed as `aetheris.config.example.json` (copy, do not commit secrets).

---

## Paths that matter

| Path | Meaning |
|------|---------|
| `./.aetheris/plugins` | Default local plugin discovery root |
| `templates/` (package) | Shipped template packs |
| `dist/` | Build output (not committed) |
| `./aetheris.config.json` | Optional defaults |

---

## Developer workspace tips

- Always `pnpm build` before CLI smoke if you changed TypeScript.
- Use `--yes` in scripts to skip description prompts.
- On Windows, prefer `E:/path` or quoted paths for `--directory`.
- Keep secrets out of the repo; use OS secret stores for any future tokens (not needed today).

---

## Generated projects

Scaffolded apps get their own `.gitignore` (includes `.env`). They do **not** inherit Aetheris’s plugin directory unless the user adds it.
