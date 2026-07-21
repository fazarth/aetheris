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

See the normative layout: `docs/PLUGIN_LAYOUT.md`.

## Try it

```bash
mkdir -p .aetheris/plugins
cp -r examples/plugins/example-hello .aetheris/plugins/
pnpm build
pnpm aetheris plugins list
pnpm aetheris templates list
pnpm aetheris init demo --template hello-lib --directory .tmp --force --yes
```

**Resolution policy:** package templates win over plugin templates when ids collide.

**Security:** hooks are declarative (`log` only). Optional `integrity.sha256` maps are verified at discovery. No plugin JS is executed.
