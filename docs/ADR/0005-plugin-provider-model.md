# ADR 0005 — Provider and Plugin Model

## Status

Accepted

## Context

Aetheris must be extensible (new templates, commands, hooks) without rewriting core use cases. Hardcoding FS and template access would block testing and future packs.

## Decision

1. **Provider pattern**: application depends on ports (`IFileSystem`, `ITemplateEngine`, `ITemplateRepository`, `ILogger`, …).  
2. **Plugin architecture**: plugins may register commands, template packs, and lifecycle hooks.  
3. **DI**: concrete implementations are wired only in `src/composition`.  

v0.1 implements providers + built-in template pack; formal plugin discovery is scheduled for M2 but ports must not preclude it.

## Consequences

- Positive: testability, swappable infra, clear extension story  
- Negative: more files/interfaces than a script-style CLI  

## Alternatives

- God-object CLI script — fast start, poor longevity  
- Runtime service locator scattered everywhere — harder to track dependencies  
