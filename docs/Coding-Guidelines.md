# Coding Guidelines — Aetheris

Cross-references: [Architecture.md](./Architecture.md) · [Tech-Stack.md](./Tech-Stack.md) · [Security.md](./Security.md) · [Testing-Strategy.md](./Testing-Strategy.md) · `.ai/AI_RULES.md`

These rules apply to **this repository**. Generated projects should adopt the same spirit via their own `docs/Coding-Guidelines.md`.

---

## Naming

| Kind | Convention | Example |
|------|------------|---------|
| Files / folders | `kebab-case` for docs; TypeScript modules `kebab-case.ts` | `project-planner.ts` |
| Classes / types | `PascalCase` | `InitProject`, `ProjectName` |
| Functions / methods | `camelCase` | `getAetherisVersion` |
| Constants | `SCREAMING_SNAKE` or `PascalCase` for enums | `DEFAULT_TEMPLATE_ID` |
| Ports / interfaces | `I` prefix for application ports | `IFileSystem`, `ITreeHasher` |
| Errors | `*Error` extending `AetherisError` | `ValidationError` |
| Tests | `*.test.ts` under `tests/` | `cli-smoke.test.ts` |

Names describe **domain intent**, not implementation (`HashPluginIntegrity`, not `DoStuff`).

---

## Folder structure (frozen)

```
src/domain          # pure rules — no node:*, no Commander, no Handlebars
src/application     # use cases + ports only
src/infrastructure  # Node, Handlebars, FS, discovery
src/interfaces/cli  # thin Commander adapters
src/plugins         # built-in descriptors only
src/composition     # DI / wiring only
```

Do **not** rename layers without ADR + approval.

---

## Dependency & layering

1. Domain imports only domain (and nothing from Node).
2. Application depends on **ports**, never concrete infrastructure.
3. Infrastructure implements ports; may use `node:*`.
4. CLI maps argv → use case → stdout/stderr; no business rules.
5. Composition constructs the graph once per process.

New runtime dependencies require explanation (why, alternatives) and docs update. Prefer stdlib.

---

## SOLID & Clean Architecture

- **S** — one reason to change per use case / adapter.
- **O** — extend via ports, templates, declarative plugins; not by forking core.
- **L** — port implementations must honor documented contracts.
- **I** — keep ports small (`ITreeHasher` separate from `IFileSystem`).
- **D** — high-level modules depend on abstractions.

---

## Error handling

- Prefer typed errors with stable **codes** (`VALIDATION_ERROR`, `TARGET_EXISTS`, …).
- Fail fast on invalid input (names, paths, manifests).
- Do not swallow errors in use cases; CLI maps them to exit codes (see [EXIT_CODES.md](./EXIT_CODES.md)).
- Never use empty `catch {}` without logging or rethrow.

---

## Logging

- Use `ILogger` from application; do not `console.*` inside domain/application.
- Levels: `info` / `success` for user progress; `warn` for recoverable issues; `error` for failures.
- No secrets, tokens, or full env dumps in logs.

---

## Dependency injection

- Wire only in `src/composition/container.ts`.
- Pass collaborators via constructor.
- Tests inject fakes (temp dirs, silent logger, custom roots).

---

## Async programming

- Prefer `async`/`await` over raw Promise chains.
- Do not block the event loop with sync FS in hot paths except intentional bootstrap (e.g. version read once).
- Parallelize only independent I/O; keep generation order deterministic for templates when order matters for UX.

---

## Performance

- Optimize only with evidence (this is a local CLI).
- Avoid N+1 directory walks when a single walk suffices.
- `--diff` / dry-run may re-render; acceptable for template sizes we ship.

---

## Testing

See [Testing-Strategy.md](./Testing-Strategy.md). Every behavior change needs tests or an explicit reason in the PR.

---

## Documentation

- User-visible behavior → `CHANGELOG.md` + update `COMPATIBILITY.md` if the public surface changes.
- Architectural decisions → ADR.
- AI agents read `.ai/` first — keep it truthful.

---

## Security (coding)

- Validate all external strings (CLI args, config, plugin manifests).
- Reject path traversal (`..`, absolute template paths).
- Never `eval`, dynamic `import()` of plugins, or shell hooks.
- See [Security.md](./Security.md).

---

## Code review bar

Use `.ai/AI_REVIEW.md` and `.ai/AI_CHECKLIST.md` before merge.
