# Product Scope — Aetheris

## In scope (shipped through v0.2)

- CLI application (`aetheris`) on Node.js + TypeScript (ESM)  
- Project generation via Handlebars templates  
- Package templates: `default-ts-app`, `ts-lib`, `ts-cli`  
- Documentation and AI context spine (`.ai/`, `docs/`, `prompts/`)  
- Clean Architecture layout inside the CLI itself  
- Providers: FS, templates, logging, config, plugin registry/discovery  
- Local plugin discovery (`plugin.json`) + composite template roots  
- `plugins list`, `templates list`  
- Config defaults (`aetheris.config.json`)  
- Dry-run mode (`init --dry-run`)  
- Tests for domain rules, plugins, templates, init integration  
- Local-first operation (no network required for core generate)

## In scope (v0.3 extensibility)

- Declarative generate hooks (`beforeGenerate` / `afterGenerate`) via allowlisted catalog  
- Third-party / local plugin **layout specification** + validation  
- Integrity checks for local plugin packs (hashes)  
- Optional interactive prompts for missing non-secret fields  

## Explicitly deferred / not scheduled

| Area | Status |
|------|--------|
| `doctor` command | Deferred (nice-to-have) |
| Dynamic JS plugin modules | **Rejected for security** (declarative only) |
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
Install Aetheris → aetheris templates list → aetheris init my-app
  → open my-app → read .ai/ + docs/ → develop with AI safely
```

## Scope change process

1. Propose in docs / ADR  
2. Update Product-Scope + Roadmap  
3. Approve  
4. Implement  

Silent scope expansion is a process failure.
