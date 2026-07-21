# Local plugins example

Aetheris discovers plugins from:

1. `AETHERIS_PLUGINS_DIR` (if set), else
2. `./.aetheris/plugins` relative to the current working directory

Each plugin is a directory containing `plugin.json`:

```json
{
  "id": "example-hello",
  "name": "Example Hello Plugin",
  "version": "0.1.0",
  "description": "…",
  "templates": []
}
```

## Try it

```bash
mkdir -p .aetheris/plugins
cp -r examples/plugins/example-hello .aetheris/plugins/
pnpm build
pnpm aetheris plugins list
```

You should see `core` (builtin) and `example-hello` (local).

M2 scope: **discovery + list only**. Local plugins do not yet inject template packs into the generator (that is a follow-up).
