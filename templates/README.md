# Templates

Generator packs consumed by `aetheris init`.

## Package packs

| Id | Foundation depth | Description |
|----|------------------|-------------|
| `default-ts-app` | **Canonical tree** | Full app foundation (matches standard layout below) |
| `ts-lib` | Library-focused | Leaner public-API spine |
| `ts-cli` | CLI-focused | Leaner thin-adapter spine |

### Canonical generated layout (`default-ts-app`)

```
Project/
├── .ai/
│   ├── AI_CONTEXT.md
│   ├── AI_RULES.md
│   ├── AI_WORKFLOW.md
│   ├── AI_CHECKLIST.md
│   ├── CURRENT_SPRINT.md
│   └── AI_REVIEW.md
├── docs/
│   ├── Vision.md
│   ├── PRD.md
│   ├── Architecture.md
│   ├── Tech-Stack.md
│   ├── Security.md
│   ├── Coding-Guidelines.md
│   ├── Testing-Strategy.md
│   ├── Deployment.md
│   ├── Environment.md
│   ├── Roadmap.md
│   ├── Known-Limitations.md
│   ├── Risk-Register.md
│   ├── Glossary.md
│   └── ADR/
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

Plus scaffold runtime files: `package.json`, `tsconfig.json`, `src/`, `.gitignore` (and optional `examples/`).

## Plugin packs

Local plugins may add packs under `.aetheris/plugins/<name>/templates/<id>/`.

## Layout rules

Each pack requires `template.json` and template files. Optional `.hbs` suffix is stripped on output after Handlebars rendering.

## Config defaults

Optional `aetheris.config.json` in cwd — see `aetheris.config.example.json`. CLI flags override config.
