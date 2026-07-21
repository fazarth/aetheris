# Risk Register — Aetheris

Cross-references: [Security.md](./Security.md) · [Known-Limitations.md](./Known-Limitations.md) · [Roadmap.md](./Roadmap.md) · [Architecture.md](./Architecture.md)

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|----|------|------------|--------|------------|--------|
| R1 | Pressure to add dynamic JS/shell plugins | Med | High (RCE) | ADR-0007 freeze; COMPATIBILITY rejects | Maintainer |
| R2 | Remote templates without signing | Med | High (supply chain) | Keep remote out of scope until signed model | Maintainer |
| R3 | Docs drift from CLI behavior | Med | Med (AI misbehavior) | COMPATIBILITY + CI smoke + checklist | Maintainer |
| R4 | Semver break without MAJOR bump | Low | High (trust) | COMPATIBILITY + RELEASE process | Maintainer |
| R5 | Path traversal in plugins/templates | Low | High | Validation + security tests | Maintainer |
| R6 | Windows/bash pack smoke friction | Med | Low | Document Git Bash; CI on Windows for unit/build | Maintainer |
| R7 | Contributor expands architecture silently | Med | Med | AI_RULES + ADR requirement | Maintainer |
| R8 | Large CLI/discovery modules harden slowly | Med | Low | Feature freeze; incremental splits post-1.0 | Maintainer |
| R9 | Generated foundations under-documented | Med | Med | Foundation template pack (this sprint) | Maintainer |
| R10 | npm publish with wrong metadata/remote | Low | Med | package.json repository fields + pack-smoke | Maintainer |

## Review cadence

- Before each **minor/major** release: re-read this register.
- After any security report: add row + link fix/test.

## Closed risks (examples)

| ID | Note |
|----|------|
| R-CA-hash | Application imported Node for hashing — closed in 0.4.1 via `ITreeHasher` |
| R-integrity-self | `plugin.json` self-hash — closed in 0.4.1 policy |
