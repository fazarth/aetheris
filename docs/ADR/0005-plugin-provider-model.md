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

Local plugins are **listable** and may contribute template packs under `<pluginRoot>/templates/<id>/`. Package templates still win on id collision. Dynamic JS plugin modules and generate hooks remain deferred.

**Integrity (amended v0.4.1):** optional `integrity.files` sha256 map **must not include `plugin.json`**. Generate with `aetheris plugins hash` (excludes `plugin.json` automatically).

## Consequences

- Positive: testability, swappable infra, clear extension story  
- Negative: more files/interfaces than a script-style CLI  
- Trade-off: multi-root template lookup is simple (ordered composite) rather than a full plugin runtime  
- Integrity self-hash of the manifest is intentionally unsupported  

## Alternatives

- God-object CLI script — fast start, poor longevity  
- Runtime service locator scattered everywhere — harder to track dependencies  
- Full plugin runtime (dynamic import of JS modules) early — deferred for security and simplicity  
 
