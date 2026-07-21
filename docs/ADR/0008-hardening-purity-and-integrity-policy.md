# ADR 0008 — Hardening: Application Purity & Integrity File Policy

## Status

Accepted (v0.4.1)

## Context

Architecture review found `HashPluginIntegrity` importing Node `fs`/`crypto` in the application layer, violating Clean Architecture. Integrity maps that include `plugin.json` are self-referential and unreliable.

## Decision

1. Introduce port `ITreeHasher` implemented only in infrastructure (`NodeTreeHasher`).  
2. Application `HashPluginIntegrity` depends solely on `IFileSystem` + `ITreeHasher`.  
3. **Integrity maps must never include `plugin.json`.** Hash content/template files only. Discovery rejects maps that list `plugin.json`.  
4. CLI `--version` and doctor read version from **`package.json` only** (`getAetherisVersion()`).

## Consequences

- Positive: dependency rule restored; integrity maps stable after `--write`  
- Negative: cannot pin the manifest file itself via integrity (acceptable; hash the payload)

## Alternatives

- Two-phase hash of plugin.json — more complex, deferred  
- Keep Node in application — rejected  
