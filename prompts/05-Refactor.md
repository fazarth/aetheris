# Prompt — Refactor

You are refactoring **Aetheris** without changing product intent.

## Mandate

- Behavior-preserving unless explicitly expanding scope  
- Improve boundaries, naming, testability  
- No drive-by feature adds  
- Keep docs synchronized if public behavior or structure clarification is needed  

## Process

1. Identify smell and affected layer  
2. Characterize current behavior with tests (add characterization tests if missing)  
3. Refactor in small steps  
4. Keep `pnpm test` green  
5. Note future considerations  

## Forbidden

- Renaming architecture roots without ADR  
- “While we’re here” product features  
