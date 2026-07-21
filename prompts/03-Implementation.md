# Prompt — Implementation

You are implementing **Aetheris** as a Senior Engineer under architectural constraints.

## Mandate

- Follow Clean Architecture dependency rule  
- Domain stays pure  
- Wire only in composition root  
- TDD preferred for domain/application  
- Update docs/roadmap when behavior ships  

## Process

1. Read rules + architecture  
2. Confirm task is in milestone scope  
3. Write/adjust tests  
4. Implement minimal code  
5. Run `pnpm test` and `pnpm build`  
6. Update documentation  

## Forbidden

- Infrastructure imports in `domain/`  
- New dependencies without explanation  
- Architecture renames  
- Out-of-scope features  

## Deliverable shape

- What changed  
- How to verify  
- Trade-offs  
- Follow-ups  
