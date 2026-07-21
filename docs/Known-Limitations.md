# Known Limitations — Aetheris

Cross-references: [COMPATIBILITY.md](./COMPATIBILITY.md) · [EXIT_CODES.md](./EXIT_CODES.md) · [Roadmap.md](./Roadmap.md) · [Security.md](./Security.md)

These are **accepted** limitations of the current stable line. They are not bugs unless marked otherwise.

---

## Product form

| Limitation | Detail |
|------------|--------|
| CLI-only | No supported embeddable library API for 1.0 |
| Local-first | No remote template marketplace or network install |
| No multi-tenant SaaS | Not a hosted control plane |

---

## CLI & automation

| Limitation | Detail |
|------------|--------|
| `--diff` exit code | Always **0** on successful plan; does not signal “would change” (parse stdout) |
| Interactive description | Prompts only on TTY; CI must use `--yes` or non-TTY |
| `init <name>` | Name is a **single path segment**, not a full path — use `--directory` for parent |
| Pack smoke | `pnpm pack:smoke` requires **bash** (Git Bash on Windows) |

---

## Plugins & templates

| Limitation | Detail |
|------------|--------|
| Hooks | Only declarative action `log` |
| No plugin JS | Dynamic import / shell hooks rejected by design |
| Integrity | Maps must not include `plugin.json` (self-referential) |
| Package wins | Package template ids shadow plugin packs with the same id |
| Trust | Local plugins can write arbitrary **content** under the target project (user-trusted) |

---

## Generator

| Limitation | Detail |
|------------|--------|
| Handlebars `noEscape` | Suitable for source files; not HTML-escaping for web output |
| Generated package version | Defaults to `0.0.1` for the **scaffold**, not the Aetheris CLI version |
| Template variables | Implicit set (`projectName`, `description`, `version`, `year`, `templateId`, `templateName`) — no formal schema file yet |

---

## Platform

| Limitation | Detail |
|------------|--------|
| Node | Requires ≥ 20 |
| Path UX | Absolute Windows paths as `<name>` fail validation by design |

---

## Documentation debt (non-blocking)

- Historical PRD still titled “v0.1” in places; treat [COMPATIBILITY.md](./COMPATIBILITY.md) as the living public contract.
- Example plugins may omit committed integrity maps.

When a limitation is removed, update this file and CHANGELOG.
