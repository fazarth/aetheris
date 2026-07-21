# ADR 0006 — Config File Defaults and Dry-Run

## Status

Accepted

## Context

Users need stable defaults across invocations and a safe way to preview generation without mutating the filesystem.

## Decision

1. Load optional `aetheris.config.json` from the process working directory (`template`, `directory`, `description`).  
2. CLI flags always override config values.  
3. Support `init --dry-run` which resolves templates and reports planned relative paths without writing.

## Consequences

- Positive: faster repeat usage; safer experimentation  
- Negative: another file convention to document  

## Alternatives

- Interactive prompts only — deferred to 0.3.x  
- Environment variables only — less discoverable for project-local defaults  
