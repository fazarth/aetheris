# Templates

Generator packs consumed by `aetheris init`.

## Package packs

| Id | Description |
|----|-------------|
| `default-ts-app` | Modular TypeScript app + full engineering docs + `.ai` spine |
| `ts-lib` | TypeScript library package |
| `ts-cli` | TypeScript CLI with bin entry |

`default-ts-app` includes Vision, PRD, Architecture, Tech-Stack, Coding-Guidelines, Testing-Strategy, Security, Deployment, Environment, Roadmap, CURRENT_*, Known-Limitations, Risk-Register, Glossary, ADRs, CONTRIBUTING.

## Plugin packs

Local plugins may add packs under `.aetheris/plugins/<name>/templates/<id>/`.

## Layout

Each pack requires `template.json` and template files. Optional `.hbs` suffix is stripped on output after Handlebars rendering.

## Config defaults

Optional `aetheris.config.json` in cwd — see `aetheris.config.example.json`. CLI flags override config.
