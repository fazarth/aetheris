# Tech Stack — Aetheris

## Runtime

| Choice | Version policy | Rationale |
|--------|----------------|-----------|
| Node.js | Active LTS | Ubiquitous CLI platform, strong Windows support |
| TypeScript | 5.x | Type safety, long-term maintainability |
| Module system | ESM (`"type": "module"`) | Modern Node default direction |

## CLI & libraries

| Choice | Role | Rationale |
|--------|------|-----------|
| Commander | CLI parsing | Mature, documented, low ceremony |
| Handlebars | Template rendering | Stable, partials, AI-familiar, no code exec |
| pnpm | Package manager | Strict, fast, efficient disk use |

## Tooling

| Choice | Role |
|--------|------|
| Vitest | Unit + integration tests |
| tsc | Emit `dist/` for bin entry |
| Node built-in `node:fs/promises`, `node:path` | Infrastructure FS |

## Deliberately not chosen (v0.1)

| Rejected | Why |
|----------|-----|
| NestJS / heavy frameworks | Overkill for CLI generator |
| Jest | Vitest is faster ESM-native fit |
| EJS / Pug with complex runtime | Prefer pure logic-less templates |
| Yarn Berry PnP | pnpm is the default here |
| Electron / desktop shell | Out of product scope |
| Cloud SDKs | Out of scope |

## Repository packaging

- **Single package** `aetheris` for v0.1  
- Binary entry: `dist/interfaces/cli/main.js` (or `dist/main.js` composition entry)  
- Templates shipped **inside the package** under `templates/` (copied/read at runtime from package root)

## Compatibility

- Windows 10+ (primary contributor environment)  
- macOS and Linux  

## Upgrade policy

- Prefer minor/patch dependency updates that do not break public CLI  
- Major upgrades require note in Roadmap + risk review  
