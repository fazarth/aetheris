# AI Checklist — Aetheris

Use before considering work complete.

## Understanding

- [ ] Read `.ai/AI_CONTEXT.md`  
- [ ] Read `.ai/AI_RULES.md`  
- [ ] Read relevant `docs/` (Architecture, Roadmap, ADRs)  
- [ ] Confirmed feature is in scope  

## Design

- [ ] Approach respects Clean Architecture layers  
- [ ] No hardcoded config/paths that should be injected  
- [ ] Extension points considered (provider/plugin) without over-engineering  
- [ ] Trade-offs written down (PR, ADR, or docs note)  

## Implementation

- [ ] Domain has no infrastructure imports  
- [ ] Use cases depend on ports (interfaces), not concrete FS/CLI  
- [ ] Composition root wires dependencies  
- [ ] CLI layer is thin  
- [ ] No intentional architecture break  

## Quality

- [ ] Tests added/updated and passing  
- [ ] `pnpm build` succeeds  
- [ ] Edge cases: invalid names, existing directories, path traversal  
- [ ] Windows path behavior considered  

## Documentation

- [ ] `docs/` updated if user-facing or architectural  
- [ ] `.ai/AI_CONTEXT.md` capabilities/status updated if needed  
- [ ] `docs/Roadmap.md` progress updated  
- [ ] ADR added/updated if decision changed  
- [ ] Examples or fixtures updated  

## Security

- [ ] No secrets committed  
- [ ] Project/template paths sanitized  
- [ ] No execution of remote untrusted code  

## Review

- [ ] Self-reviewed with `AI_REVIEW.md`  
- [ ] Out-of-scope items not introduced  

## Release readiness (when cutting a version)

- [ ] Version bumped consistently (`package.json`, AI_CONTEXT, README)  
- [ ] Changelog note (if maintained)  
- [ ] Smoke: `--version`, `--help`, `init`  
