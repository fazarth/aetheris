# Architecture — Aetheris

## Style

**Modular Monolith** implemented with **Clean Architecture** boundaries, extended via **Provider** and **Plugin** patterns, wired through **Dependency Injection** at a single composition root.

## System context

```
Developer / AI Agent
        │
        ▼
   aetheris CLI  ──renders──►  Generated project foundation
        │
        ├── Template packs (Handlebars)
        ├── Providers (FS, logger, template engine)
        └── Plugins (built-in + local discovery; hooks/packs contribution later)
```

## Logical layers

```
src/
  interfaces/cli/     # Commander: argv → use case → stdout/stderr
  application/        # Use cases + port interfaces
  domain/             # Pure models & validation rules
  infrastructure/     # Node FS, Handlebars, console logger, template repo
  plugins/            # Built-in plugin(s)
  composition/        # DI container / factory
```

### Dependency rule

```
interfaces → application → domain
infrastructure → application ports + domain
composition → everything (wiring only)
```

**Domain must not import** Node APIs, Commander, Handlebars, or plugins.

## Core domain concepts

| Concept | Meaning |
|---------|---------|
| `ProjectName` | Validated name for a new project directory |
| `TemplateId` | Identifier of a template pack (e.g. `default-ts-app`) |
| `TemplateManifest` | Metadata + file map / engine config for a pack |
| `GenerateRequest` | Name, target path, template id, force flag, variables |
| `GenerateResult` | Output path + list of written relative paths |

## Application use cases (v0.1)

| Use case | Responsibility |
|----------|----------------|
| `InitProject` | Validate → resolve template → render → write (or dry-run plan) |
| `GetVersion` | Return package version string |
| `LoadPlugins` | Register built-ins, discover local plugins, populate registry |
| `ListPlugins` | Return sorted loaded plugin descriptors |
| `ListTemplates` | Return available template pack summaries (package + plugins) |

## Ports (providers)

| Port | Responsibility |
|------|----------------|
| `IFileSystem` | exists, ensureDir, writeFile, readDir, isEmptyDirectory |
| `ITemplateEngine` | render(string, vars) → string |
| `ITemplateRepository` | getManifest, readTemplateFile, listTemplateFiles |
| `ILogger` | info, warn, error, success |
| `IPluginRegistry` | register / list / get plugin descriptors |
| `IPluginDiscovery` | discover plugin descriptors from a source |
| `IConfigLoader` | load optional `aetheris.config.json` defaults |
| `IClock` | now() (optional; testability) |

## Plugin model

### Shipped (M2 + generator wiring)

- **Built-in:** `core` plugin (declares `default-ts-app` template id)  
- **Local discovery:** directories under `AETHERIS_PLUGINS_DIR` or `./.aetheris/plugins/<name>/plugin.json`  
- **CLI:** `aetheris plugins list`, `aetheris templates list`  
- **Policy:** package templates win on id collision; local plugin packs live under `<plugin>/templates/<id>/`  
- **Composite repository:** package root first, then each local plugin's `templates/` root  

### Declared for later

- Additional CLI commands from plugins  
- Lifecycle hooks: `beforeGenerate`, `afterGenerate`  
- Dynamic JS plugin modules  

See `examples/plugins/` for a sample local plugin + `hello-lib` template.

## Generation pipeline

1. Parse CLI args  
2. Map to `GenerateRequest`  
3. Validate `ProjectName` and target path  
4. Resolve template via `ITemplateRepository`  
5. `beforeGenerate` hooks (if any)  
6. For each template file: read → Handlebars render → write under target  
7. `afterGenerate` hooks  
8. Log summary + next steps  

## Configuration

Convention over configuration:

- Default template: `default-ts-app` (overridable via `aetheris.config.json` or `--template`)  
- Default target: `./<name>` under cwd or config `directory`  
- Package templates: `default-ts-app`, `ts-lib`, `ts-cli`  
- `init --dry-run` plans files without writing  
- CLI flags override config file values  

## Error model

Use typed application errors (e.g. `ValidationError`, `TargetExistsError`, `TemplateNotFoundError`) mapped to CLI exit codes and messages.

## Cross-cutting

- **Logging:** infrastructure console logger  
- **Paths:** always via path APIs; never string-concat OS paths ad hoc in domain  
- **Security:** reject `..` and absolute escapes in project name; see Security.md  

## ADRs

| ADR | Topic |
|-----|--------|
| [0001](./ADR/0001-record-architecture-decisions.md) | Use ADRs |
| [0002](./ADR/0002-modular-monolith.md) | Modular monolith |
| [0003](./ADR/0003-typescript-node-cli.md) | TS + Node CLI stack |
| [0004](./ADR/0004-handlebars-templates.md) | Handlebars |
| [0005](./ADR/0005-plugin-provider-model.md) | Provider + plugin |
| [0006](./ADR/0006-config-and-dry-run.md) | Config defaults + dry-run |

## Future considerations

- Interactive prompts (Inquirer or similar) behind a port  
- Remote template packs with integrity checks  
- Monorepo multi-package split if publish surface grows  
- Dry-run and diff mode for generators  

## Non-negotiable

Do **not** rename layers or invent a parallel architecture without a new ADR and explicit approval.
