# Aetheris

**AI Software Engineering Framework** — an extensible CLI that generates production-ready software foundations for AI-assisted development.

| | |
|---|---|
| Version | **0.4.3** |
| Phase | Foundation completion (engineering docs spine) |
| Architecture | Modular Monolith · Clean Architecture |
| Stack | Node.js · TypeScript · Commander · Handlebars |
| Package manager | pnpm |
| License | MIT |

---

## Why Aetheris

AI coding assistants perform best when a project already has:

- Clear structure
- Architecture documentation
- Coding rules
- AI context files
- A predictable workflow

Aetheris standardizes those foundations so any assistant can understand a project with **minimal extra context**.

---

## Quick start

```bash
# Install dependencies
pnpm install

# Build
pnpm build

# Run CLI
pnpm aetheris --help
pnpm aetheris --version

# Generate a new project foundation
pnpm aetheris init my-app
pnpm aetheris init my-lib --template ts-lib
pnpm aetheris init my-cli --template ts-cli

# Preview without writing files
pnpm aetheris init preview-app --dry-run

# Skip optional interactive description prompt
pnpm aetheris init my-app --yes

# Environment check
pnpm aetheris doctor

# Validate loaded plugins
pnpm aetheris plugins validate

# Path + content plan (no write)
pnpm aetheris init existing-app --diff --force

# Generate sha256 integrity map for a local plugin
pnpm aetheris plugins hash ./examples/plugins/example-hello
# pnpm aetheris plugins hash ./path/to/plugin --write
```

Generated projects include `.ai/`, `docs/`, and a modular TypeScript skeleton ready for AI-assisted development.

### Config defaults

Optional `aetheris.config.json` in the working directory (see `aetheris.config.example.json`):

```json
{
  "template": "default-ts-app",
  "directory": ".",
  "description": "My project"
}
```

CLI flags override config values.

### Local plugins

By default Aetheris scans `./.aetheris/plugins/*/plugin.json` (or `AETHERIS_PLUGINS_DIR`). Plugin template packs live under `templates/<id>/` inside the plugin folder. Layout + integrity rules: [`docs/PLUGIN_LAYOUT.md`](docs/PLUGIN_LAYOUT.md). See [`examples/plugins/`](examples/plugins/).

Hooks are **declarative only** (`log`). Dynamic plugin JavaScript is not executed.

---

## Documentation map (read in this order)

1. [`.ai/AI_CONTEXT.md`](.ai/AI_CONTEXT.md) — current phase, constraints, stack
2. [`.ai/AI_RULES.md`](.ai/AI_RULES.md) — non-negotiable rules
3. [`.ai/AI_WORKFLOW.md`](.ai/AI_WORKFLOW.md) — how work proceeds
4. [`docs/COMPATIBILITY.md`](docs/COMPATIBILITY.md) — **1.0 supported surface & semver**
5. [`docs/EXIT_CODES.md`](docs/EXIT_CODES.md)
6. [`docs/Vision.md`](docs/Vision.md)
7. [`docs/Product-Scope.md`](docs/Product-Scope.md)
8. [`docs/PRD.md`](docs/PRD.md)
9. [`docs/Architecture.md`](docs/Architecture.md)
10. [`docs/Tech-Stack.md`](docs/Tech-Stack.md)
11. [`docs/Coding-Guidelines.md`](docs/Coding-Guidelines.md)
12. [`docs/Testing-Strategy.md`](docs/Testing-Strategy.md)
13. [`docs/Security.md`](docs/Security.md)
14. [`docs/Deployment.md`](docs/Deployment.md) · [`Environment.md`](docs/Environment.md)
15. [`docs/Known-Limitations.md`](docs/Known-Limitations.md) · [`Risk-Register.md`](docs/Risk-Register.md) · [`Glossary.md`](docs/Glossary.md)
16. [`docs/CURRENT_SPRINT.md`](docs/CURRENT_SPRINT.md) · [`CURRENT_MILESTONE.md`](docs/CURRENT_MILESTONE.md)
17. [`docs/Roadmap.md`](docs/Roadmap.md)
18. [`docs/ADR/`](docs/ADR/)
19. [`docs/RELEASE.md`](docs/RELEASE.md) · [`SECURITY.md`](SECURITY.md) · [`CONTRIBUTING.md`](CONTRIBUTING.md)

Prompts for role-based AI sessions live in [`prompts/`](prompts/).

**CI tip:** always pass `--yes` (or non-TTY) for `init` in automation.

---

## Architecture (summary)

```
src/
  domain/           # Pure models & rules
  application/      # Use cases (ports in, DTOs out)
  infrastructure/   # FS, Handlebars, logging, plugin loader
  interfaces/cli/   # Commander adapters
  plugins/          # Built-in & discovered plugins
  composition/      # DI / composition root
```

Principles: SOLID · Clean Architecture · Provider Pattern · Plugin Architecture · DI · Convention over Configuration · Everything documented · Every material decision has an ADR.

---

## Out of scope (1.0 product)

Cloud · Authentication · Database · Dashboard · Billing · AI Chat · Microservices · Dynamic JS/shell plugins · Remote unsigned packs

---

## Development

```bash
pnpm install
pnpm test
pnpm build
pnpm aetheris doctor
pnpm aetheris init tmp-demo --force --yes
# Optional release pack smoke:
# pnpm pack:smoke
```

See [`.ai/AI_CHECKLIST.md`](.ai/AI_CHECKLIST.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md) before merging work.

---

## Contributing

1. Read `.ai/` and `docs/COMPATIBILITY.md` first.
2. Do not change architecture without an ADR and approval.
3. Do not expand 1.0 surface without a COMPATIBILITY update + MAJOR/MINOR as required.
4. Every change: docs + tests as needed + CHANGELOG for user-visible fixes.

---

## License

MIT — see [LICENSE](LICENSE).
