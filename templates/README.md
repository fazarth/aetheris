# Templates

Generator packs consumed by `aetheris init`.

## Package packs

| Id | Foundation depth | Description |
|----|------------------|-------------|
| `default-ts-app` | Full app spine | Modular TS app + full engineering docs + `.ai` |
| `ts-lib` | Library-focused | Public API spine, coding/security/testing docs |
| `ts-cli` | CLI-focused | Thin adapter spine, env/security/testing docs |

### default-ts-app

Vision, PRD, Architecture, Tech-Stack, Coding-Guidelines, Testing-Strategy, Security, Deployment, Environment, Roadmap, CURRENT_*, Known-Limitations, Risk-Register, Glossary, ADRs, CONTRIBUTING, full `.ai` pack.

### ts-lib / ts-cli

Intentionally **leaner** than the app pack (no PRD/deploy wizard), but still ship:

- Vision, Architecture, ADRs  
- Tech-Stack, Coding-Guidelines, Testing-Strategy, Security  
- Roadmap, Known-Limitations, CONTRIBUTING  
- `.ai` context/rules/checklist  
- `ts-cli` also includes Environment  

## Plugin packs

Local plugins may add packs under `.aetheris/plugins/<name>/templates/<id>/`.

## Layout

Each pack requires `template.json` and template files. Optional `.hbs` suffix is stripped on output after Handlebars rendering.

## Config defaults

Optional `aetheris.config.json` in cwd — see `aetheris.config.example.json`. CLI flags override config.
