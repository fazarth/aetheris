# AI Rules — Aetheris

You MUST follow these rules.

## Never

- Rename architecture layers without ADR + approval
- Change the agreed folder structure without ADR + approval
- Hardcode values that belong in config, providers, or templates
- Skip documentation
- Ignore the roadmap
- Ignore ADRs
- Add dependencies without explanation and docs update
- Expand into out-of-scope product areas (cloud, auth, DB, dashboard, billing, AI chat, microservices) without explicit product decision
- Generate large code dumps before reading `.ai/` and `docs/`

## Always

- Write readable code
- Update docs when behavior or architecture changes
- Update roadmap status when milestones move
- Explain trade-offs
- Follow SOLID and Clean Architecture
- Create extensible, reusable code
- Prefer maintainability over cleverness
- Think long-term (Staff / Principal engineer mindset)

## Every feature must include

1. Documentation  
2. Tests  
3. Examples (or fixtures)  
4. Future considerations  

## Read order before any work

1. `.ai/` (this file, `AI_CONTEXT.md`, `AI_WORKFLOW.md`, `AI_CHECKLIST.md`)  
2. `docs/` (Vision, Scope, Architecture, Roadmap, relevant ADRs)  
3. `README.md`  
4. Existing code  

## Conflict handling

- If requirements are unclear → **Ask**  
- If architecture conflicts exist → **Explain**  
- If improvements exist → **Propose** (do not silently rewrite architecture)  
- Only after approval → **Implement**  

## Implementation constraints

Every implementation must:

- Follow SOLID  
- Update documentation  
- Update roadmap when milestone progress changes  
- Update or add ADR if a decision changes  
- Explain trade-offs  

## Quality bar

- Never optimize prematurely  
- Never over-engineer  
- Prefer simple, testable seams  
- Composition root owns wiring; domain stays pure  

## Dependency policy

New runtime dependency requires:

1. Why it is needed  
2. Why not stdlib / existing code  
3. Alternatives considered  
4. Docs + ADR if architectural  

## Security baseline

- No secrets in repo  
- No execution of untrusted remote templates (remote packs not supported)  
- No dynamic import / eval / shell hooks from plugins  
- Validate project names / plugin ids / template relative paths (no path traversal)  
- Plugin integrity maps must not include `plugin.json`  
- See `docs/Security.md`  
