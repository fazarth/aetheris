# Tech Stack — Aetheris

Cross-references: [Architecture.md](./Architecture.md) · [ADR/0003-typescript-node-cli.md](./ADR/0003-typescript-node-cli.md) · [ADR/0004-handlebars-templates.md](./ADR/0004-handlebars-templates.md) · [Deployment.md](./Deployment.md) · [COMPATIBILITY.md](./COMPATIBILITY.md)

This document records **engineering decisions**, not a shopping list.

---

## Runtime

| Choice | Policy | Why chosen | Alternatives considered | Migration path |
|--------|--------|------------|-------------------------|----------------|
| **Node.js** | ≥ 20 (Active LTS preferred) | Universal CLI host, strong Windows support, mature FS/crypto | Go/Rust binaries — faster cold start, weaker TS template ecosystem for this team | Stay on LTS; drop EOL majors in MAJOR bumps only |
| **TypeScript 5.x** | `strict` | Long-term maintainability, AI-friendly types | Plain JS — faster edit, weaker contracts | Incremental `strict` already on; no Babel |
| **ESM** | `"type": "module"`, NodeNext | Aligns with modern Node; clean `import.meta.url` | CJS — legacy interop only | Dual publish only if forced by ecosystem (unlikely for CLI) |

---

## Product libraries

| Choice | Role | Why | Rejected alternatives | Migration |
|--------|------|-----|----------------------|-----------|
| **Commander** | CLI parsing | Mature, low ceremony, good help UX | Custom argv, yargs (heavier) | Adapter stays in `interfaces/cli`; swap parser without domain changes |
| **Handlebars** | Templates | Logic-less, no arbitrary JS exec, partials | EJS (exec risk), custom replace (too weak) | Keep logic out of templates; engine behind `ITemplateEngine` |
| **pnpm** | Package manager | Strict, fast, efficient | npm/yarn — fine for consumers; pnpm for repo | Consumers may use any client to install the published package |

---

## Tooling

| Choice | Role | Why |
|--------|------|-----|
| **Vitest** | Tests | Fast ESM-native, simple config |
| **tsc** | Emit `dist/` | No bundler required for CLI |
| **GitHub Actions** | CI | Node 20/22 × Ubuntu/Windows |
| **Node crypto/fs** | Integrity hashing | No extra deps; behind `ITreeHasher` |

---

## Deliberately not chosen

| Rejected | Why |
|----------|-----|
| NestJS / heavy frameworks | Overkill for a CLI generator |
| Jest | Vitest fits ESM better here |
| Electron | Out of product scope |
| Cloud SDKs | Out of product scope |
| Dynamic plugin loaders | Security (ADR-0007) |

---

## Version policy

| Component | Policy |
|-----------|--------|
| Aetheris package | Semver per [COMPATIBILITY.md](./COMPATIBILITY.md) |
| Node engines | `>=20`; raise floor only in MAJOR |
| Dependencies | Prefer patch/minor; review majors; keep runtime surface minimal |
| Generated projects | Independent versioning (`0.0.1` initial scaffold) |

---

## Upgrade policy

1. `pnpm outdated` / Dependabot-style review before minors.  
2. Run `pnpm test && pnpm build && pnpm pack:smoke` before release.  
3. Breaking CLI/plugin contract → MAJOR + COMPATIBILITY update.  
4. Security fixes may ship as PATCH with CHANGELOG.

---

## Packaging layout

- Single package `aetheris` (modular monolith).  
- Binary: `dist/interfaces/cli/main.js`.  
- Templates shipped under `templates/` inside the package.  
- Docs and `.ai/` included for AI-assisted contribution to Aetheris itself.
