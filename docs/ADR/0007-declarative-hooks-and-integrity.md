# ADR 0007 — Declarative Hooks, Layout Spec, Local Integrity

## Status

Accepted

## Context

v0.3 needs extensibility (hooks, third-party layout, integrity) without opening a remote code execution surface via dynamic plugin JavaScript.

## Decision

1. **Declarative hooks only** — `plugin.json` may declare `beforeGenerate` / `afterGenerate` steps limited to an allowlisted action catalog (initially `log`).  
2. **No dynamic `import()` / eval of plugin code.**  
3. Publish a normative **plugin layout specification** (`docs/PLUGIN_LAYOUT.md`).  
4. Support optional **sha256 integrity** maps for local plugin files; mismatch fails discovery.  
   **Amended (v0.4.1 / ADR-0008):** maps **must not include `plugin.json`**.  
5. Interactive prompts (if any) use Node stdlib readline, optional, skippable with `--yes`, and never for secrets.

## Consequences

- Positive: safe extensibility; clear contract for plugin authors  
- Negative: hooks cannot run arbitrary post-install scripts (by design)  

## Alternatives

- Dynamic JS plugins — rejected (RCE / supply-chain risk)  
- Shell hooks — rejected for the same reason  
- Remote packs without signatures — deferred  
