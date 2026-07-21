# Aetheris

**AI Software Engineering Framework** — an extensible CLI that generates production-ready software foundations for AI-assisted development.

| | |
|---|---|
| Version | **0.4.0** |
| Phase | Release polish (content diff · integrity hash · packaging) |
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
4. [`docs/Vision.md`](docs/Vision.md)
5. [`docs/Product-Scope.md`](docs/Product-Scope.md)
6. [`docs/Architecture.md`](docs/Architecture.md)
7. [`docs/Roadmap.md`](docs/Roadmap.md)
8. [`docs/ADR/`](docs/ADR/) — architecture decision records

Prompts for role-based AI sessions live in [`prompts/`](prompts/).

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

## Out of scope (v0.1)

Cloud · Authentication · Database · Dashboard · Billing · AI Chat · Microservices

---

## Development

```bash
pnpm install
pnpm test
pnpm build
pnpm aetheris init ./tmp-demo --force
```

See [`.ai/AI_CHECKLIST.md`](.ai/AI_CHECKLIST.md) before merging work.

---

## Contributing

1. Read `.ai/` and `docs/` first.
2. Do not change architecture without an ADR and approval.
3. Every feature: docs + tests + examples + future notes + roadmap update.

---

## License

MIT — see [LICENSE](LICENSE).
