# ADR 0005 — Provider and Plugin Model

## Status

Accepted

## Context

Aetheris must be extensible (new templates, commands, hooks) without rewriting core use cases. Hardcoding FS and template access would block testing and future packs.

## Decision

1. **Provider pattern**: application depends on ports (`IFileSystem`, `ITemplateEngine`, `ITemplateRepository`, `ILogger`, …).  
2. **Plugin architecture**: plugins may register commands, template packs, and lifecycle hooks.  
3. **DI**: concrete implementations are wired only in `src/composition`.  

v0.1 implements providers + built-in template pack. **M2** adds:

- `PluginDescriptor` domain model + `PluginId` validation  
- `IPluginRegistry` / `IPluginDiscovery` ports  
- Built-in `core` registration via `LoadPlugins`  
- Local folder discovery (`plugin.json`)  
- `aetheris plugins list`  

Local plugins are **metadata-only** in M2 (listable). Contributing template roots/hooks into `init` is a deliberate follow-up so discovery can ship without over-building the generator.

## Consequences

- Positive: testability, swappable infra, clear extension story  
- Negative: more files/interfaces than a script-style CLI  
- M2 trade-off: discoverability without full plugin power yet (avoids premature template multi-root complexity)

## Alternatives

- God-object CLI script — fast start, poor longevity  
- Runtime service locator scattered everywhere — harder to track dependencies  
- Full plugin runtime (dynamic import of JS modules) in M2 — deferred for security and simplicity 
