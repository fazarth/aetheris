# Glossary — Aetheris

| Term | Definition |
|------|------------|
| **Aetheris** | AI Software Engineering Framework delivered as a CLI that generates project foundations |
| **Foundation** | The standardized structure, docs, AI context, and architecture spine of a project |
| **Template pack** | A directory with `template.json` + files (Handlebars optional) used by `init` |
| **Package template** | Template shipped inside the Aetheris npm package under `templates/` |
| **Plugin** | Local folder with `plugin.json` (+ optional templates/hooks/integrity); no executable JS |
| **Composition root** | `src/composition` — sole place dependencies are wired |
| **Port / Provider** | Application interface for infrastructure (e.g. `IFileSystem`, `ITreeHasher`) |
| **Use case** | Application service implementing one user intention (e.g. `InitProject`) |
| **ADR** | Architecture Decision Record under `docs/ADR/` |
| **Dry-run** | `init --dry-run` — plan without writing files |
| **Diff plan** | `init --diff` — content-aware create/change/same classification without writes |
| **Integrity map** | Optional sha256 file map for a plugin; must not include `plugin.json` |
| **Public surface** | Supported CLI/config/templates/plugins defined in `COMPATIBILITY.md` |
| **Modular monolith** | Single deployable package with internal module boundaries |
| **Clean Architecture** | Dependency rule: domain/application independent of frameworks/UI/FS details |

For product scope terms, see [Product-Scope.md](./Product-Scope.md). For CLI flags, see [COMPATIBILITY.md](./COMPATIBILITY.md).
