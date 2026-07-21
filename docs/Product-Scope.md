# Product Scope — Aetheris

## In scope (v0.1 foundation)

- CLI application (`aetheris`) on Node.js + TypeScript  
- Project generation via templates (Handlebars)  
- Default TypeScript modular application foundation  
- Documentation and AI context spine (`.ai/`, `docs/`, `prompts/`)  
- Clean Architecture layout inside the CLI itself  
- Provider interfaces for FS, templates, logging  
- Plugin architecture **seams** (full discovery can land in M2)  
- Tests for domain rules and `init` integration  
- Local-first operation (no network required for core generate)

## In scope (near-term after foundation)

- Additional template packs  
- Plugin discovery and `plugins list`  
- Config file / non-interactive variable injection  
- `doctor` command for environment checks  
- Stronger validation and dry-run mode  

## Out of scope (explicit)

| Area | Reason |
|------|--------|
| Cloud hosting / SaaS control plane | Different product |
| Authentication / SSO | Not required for generator |
| Database / ORM product features | Not required for generator |
| Dashboard / admin UI product | Not required for generator |
| Billing / subscriptions | Not required for generator |
| AI Chat product | Aetheris enables AI workflows; it is not a chat app |
| Microservices runtime | Modular monolith is the chosen style |

## Users

1. **Staff+ engineers** bootstrapping serious codebases  
2. **Teams** standardizing AI-assisted delivery  
3. **AI agents** that must respect architecture and docs  

## Primary user journey (v0.1)

```
Install Aetheris → aetheris init my-app → open my-app → read .ai/ + docs/ → develop with AI safely
```

## Scope change process

1. Propose in docs / ADR  
2. Update Product-Scope + Roadmap  
3. Approve  
4. Implement  

Silent scope expansion is a process failure.
