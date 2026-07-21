# Local plugins example

Aetheris discovers plugins from:

1. `AETHERIS_PLUGINS_DIR` (if set), else
2. `./.aetheris/plugins` relative to the current working directory

Each plugin is a directory containing `plugin.json` and optional template packs:

```text
.aetheris/plugins/<plugin-name>/
  plugin.json
  templates/
    <template-id>/
      template.json
      ...files (.hbs optional)
```

```json
{
  "id": "example-hello",
  "name": "Example Hello Plugin",
  "version": "0.1.0",
  "description": "…",
  "templates": ["hello-lib"]
}
```

## Try it

```bash
mkdir -p .aetheris/plugins
cp -r examples/plugins/example-hello .aetheris/plugins/
pnpm build
pnpm aetheris plugins list
pnpm aetheris templates list
pnpm aetheris init demo --template hello-lib --directory .tmp --force
```

**Resolution policy:** package templates win over plugin templates when ids collide.
