# Product Scope — Aetheris

## In scope (shipped through v0.4.x)

- CLI application (`aetheris`) on Node.js + TypeScript (ESM)  
- Project generation via Handlebars templates  
- Package templates: `default-ts-app`, `ts-lib`, `ts-cli`  
- Documentation and AI context spine (`.ai/`, `docs/`, `prompts/`)  
- Clean Architecture layout inside the CLI itself  
- Providers: FS, templates, logging, config, plugin registry/discovery, tree hasher  
- Local plugin discovery (`plugin.json`) + composite template roots  
- `plugins list`, `plugins validate`, `plugins hash`  
- `templates list`  
- Config defaults (`aetheris.config.json`)  
- Dry-run (`init --dry-run`) and content-aware plan (`init --diff`)  
- Declarative generate hooks (allowlist `log` only)  
- Optional local integrity (sha256; **not** `plugin.json` self-hash)  
- Optional interactive description prompt (`--yes` to skip)  
- `aetheris doctor`  
- Tests for domain, plugins, templates, init, security regressions  
- Local-first operation (no network required for core generate)

## Explicitly deferred / not scheduled

| Area | Status |
|------|--------|
| Dynamic JS plugin modules | **Rejected for security** (declarative only) |
| Shell plugin hooks | **Rejected for security** |
| Remote template download | Deferred until signed integrity model |
| Cloud hosting / SaaS | Out of product scope |
| Authentication / SSO | Out of product scope |
| Database / ORM product | Out of product scope |
| Dashboard / admin UI | Out of product scope |
| Billing / subscriptions | Out of product scope |
| AI Chat product | Out of product scope |
| Microservices runtime | Out of product scope |

## Users

1. **Staff+ engineers** bootstrapping serious codebases  
2. **Teams** standardizing AI-assisted delivery  
3. **AI agents** that must respect architecture and docs  

## Primary user journey

```
Install Aetheris → aetheris doctor → aetheris templates list → aetheris init my-app --yes
  → open my-app → read .ai/ + docs/ → develop with AI safely
```

## Scope change process

1. Propose in docs / ADR  
2. Update Product-Scope + Roadmap  
3. Approve  
4. Implement  

Silent scope expansion is a process failure.
