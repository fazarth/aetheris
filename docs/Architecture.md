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
        └── Plugins (commands, hooks, packs) [seam in v0.1, discovery in M2]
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
| `InitProject` | Validate → resolve template → render → write → report |
| `GetVersion` | Return package version string |

## Ports (providers)

| Port | Responsibility |
|------|----------------|
| `IFileSystem` | exists, ensureDir, writeFile, readDir, isEmptyDirectory |
| `ITemplateEngine` | render(string, vars) → string |
| `ITemplateRepository` | getManifest, readTemplateFile, listTemplateFiles |
| `ILogger` | info, warn, error, success |
| `IClock` | now() (optional; testability) |

## Plugin model

A plugin may register:

- Additional CLI commands  
- Template packs  
- Lifecycle hooks: `beforeGenerate`, `afterGenerate`  

v0.1 ships a **built-in default template provider** via infrastructure; formal plugin discovery is M2 (see Roadmap). Interfaces should not block M2.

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

- Default template: `default-ts-app`  
- Default target: `./<name>`  
- Override later via flags/config (not required for first slice)  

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

## Future considerations

- Interactive prompts (Inquirer or similar) behind a port  
- Remote template packs with integrity checks  
- Monorepo multi-package split if publish surface grows  
- Dry-run and diff mode for generators  

## Non-negotiable

Do **not** rename layers or invent a parallel architecture without a new ADR and explicit approval.
