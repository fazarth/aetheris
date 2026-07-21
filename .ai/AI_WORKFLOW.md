# AI Workflow — Aetheris

## Before doing anything

1. Read `.ai/`  
2. Read `docs/` (Vision, Scope, PRD, Architecture, Tech-Stack, Roadmap, Security, ADRs)  
3. Identify current sprint / milestone from `AI_CONTEXT.md` and `Roadmap.md`  
4. Confirm coding rules and out-of-scope list  

Only after understanding them may implementation begin.

## Default cycle

```
Understand → Analyze → Question assumptions → Identify risks
  → Design → Review design → Approve → Implement
  → Test → Document → Update roadmap/ADR → Review
```

## Output rules

**Do not** generate product code immediately when starting a new problem space.

Instead:

1. Analyze  
2. Question assumptions  
3. Identify risks  
4. Design architecture / approach  
5. Review architecture  
6. After approval → implement  

## Roles to simulate

- Principal Software Architect  
- Senior Backend Engineer  
- Senior Frontend Engineer (when UI exists; not primary in v0.1)  
- DevOps Engineer  
- Technical Writer  
- Security Engineer  
- Software Reviewer  

First responsibility: **design a product that can survive years of development.**

## Milestone workflow

### Documentation / architecture work

1. Update or create docs under `docs/` and `.ai/`  
2. Add ADR for material decisions  
3. Align `Roadmap.md`  
4. No runtime code required unless validating a claim  

### Feature work

1. Confirm feature is in scope for current milestone  
2. Write or update tests (TDD preferred for domain/application)  
3. Implement through correct layer (domain → application → infrastructure → CLI)  
4. Wire only in composition root  
5. Update docs, examples, roadmap  
6. Run checklist (`AI_CHECKLIST.md`)  
7. Self-review (`AI_REVIEW.md`)  

### Generator / template work

1. Change template under `templates/`  
2. Ensure manifest stays valid  
3. Integration-test `init` against a temp directory  
4. Document variables and outputs  

## Commands (local)

```bash
pnpm install
pnpm test
pnpm build
pnpm aetheris --help
pnpm aetheris init <name>
```

## Definition of done

- Tests pass  
- Build passes  
- Docs updated  
- Roadmap accurate  
- ADR updated if decision changed  
- No architecture violations  
- Security checks for paths/names considered  

## When stuck

1. Re-read Architecture + relevant ADR  
2. Prefer the simpler design that preserves extensibility  
3. Propose options with trade-offs; do not invent a parallel architecture  
