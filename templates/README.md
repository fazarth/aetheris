# Templates

Generator packs consumed by `aetheris init`.

## Package packs

| Id | Description |
|----|-------------|
| `default-ts-app` | Modular TypeScript app + `.ai` + docs + ADR spine |
| `ts-lib` | TypeScript library package |
| `ts-cli` | TypeScript CLI with bin entry |

## Plugin packs

Local plugins may add packs under `.aetheris/plugins/<name>/templates/<id>/`.

## Layout

Each pack requires `template.json` and template files. Optional `.hbs` suffix is stripped on output after Handlebars rendering.

## Config defaults

Optional `aetheris.config.json` in cwd:

```json
{
  "template": "default-ts-app",
  "directory": ".",
  "description": "My project"
}
```

CLI flags override config.
