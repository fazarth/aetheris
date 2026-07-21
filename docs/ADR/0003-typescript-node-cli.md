# ADR 0003 — TypeScript Node CLI Stack

## Status

Accepted

## Context

We need a cross-platform CLI with strong typing, good Windows support, and a large ecosystem for tooling.

## Decision

- Runtime: **Node.js** (Active LTS)  
- Language: **TypeScript** with **ESM**  
- CLI framework: **Commander**  
- Package manager: **pnpm**  
- Tests: **Vitest**  
- Package/binary name: **`aetheris`**  

## Consequences

- Positive: productive DX, portable binaries via Node, typed seams  
- Negative: requires Node on the machine; not a single static binary by default  

## Alternatives

- Go/Rust CLI — excellent binaries, weaker template ecosystem fit for this team’s TS focus  
- Python Click/Typer — fine, but TS preferred for long-term web/app template alignment  
