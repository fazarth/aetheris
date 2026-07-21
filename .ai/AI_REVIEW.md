# AI Review — Aetheris

Use this for self-review or peer/AI review of changes.

## Architecture review

1. Does this change belong in the correct layer?  
2. Did we introduce a dependency from domain → infrastructure? (must be **no**)  
3. Is wiring confined to the composition root?  
4. Are new concepts named consistently with existing domain language?  
5. Would a future plugin need a rewrite to extend this? If yes, can we add a port now without over-building?

## Design review

1. Is this the simplest design that meets the milestone?  
2. Any premature abstraction?  
3. Any duplication that should be a shared helper/port?  
4. Any hardcoded values that should be config/template variables?

## Correctness

1. Happy path covered  
2. Failure modes covered (exists dir, invalid name, missing template)  
3. Tests fail for the right reason when broken (not tautologies)  

## Docs & process

1. Roadmap still true?  
2. ADR needed?  
3. AI_CONTEXT capabilities list accurate?  
4. Examples still work?

## Security & safety

1. Path traversal / absolute path escapes blocked for `init` target  
2. No shell injection via project names  
3. Template rendering does not evaluate arbitrary JS (Handlebars only)

## Product scope

Flag any of the following as **scope violations** unless explicitly approved:

- Cloud services  
- Authentication systems  
- Database integration  
- Dashboard UI product  
- Billing  
- AI chat product features  
- Microservices split  

## Verdict template

```
Verdict: Approve | Request changes | Reject
Architecture: pass/fail — notes
Tests: pass/fail — notes
Docs: pass/fail — notes
Scope: pass/fail — notes
Security: pass/fail — notes
```
