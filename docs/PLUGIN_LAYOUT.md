# Aetheris Plugin Layout Specification

**Version:** 1.0  
**Status:** Normative for local plugins (v0.3+)

## Goals

- Predictable on-disk layout for humans and tools  
- Safe discovery without executing untrusted code  
- Optional integrity verification  

## Root discovery

Plugins are loaded from **one** root (first match wins for configuration):

1. Environment `AETHERIS_PLUGINS_DIR` (absolute or relative, resolved)  
2. Else `./.aetheris/plugins` relative to process cwd  

Each **immediate subdirectory** of that root that contains `plugin.json` is a plugin candidate.

## Layout

```text
<plugins-root>/
  <plugin-folder>/
    plugin.json                 # required
    templates/                  # optional, required if templates[] non-empty
      <template-id>/
        template.json           # required per pack
        ...files                # optional .hbs suffix stripped on emit
```

### `plugin.json` schema

| Field | Type | Required | Rules |
|-------|------|----------|--------|
| `id` | string | yes | lowercase `[a-z0-9][a-z0-9._-]*`, max 64, no path seps |
| `name` | string | yes | non-empty |
| `version` | string | yes | non-empty |
| `description` | string | no | defaults to generated text |
| `templates` | string[] | no | each id must exist under `templates/<id>/template.json` |
| `hooks` | object | no | see hooks |
| `integrity` | object | no | see integrity |

### Hooks (declarative only)

```json
{
  "hooks": {
    "beforeGenerate": [{ "action": "log", "message": "starting {{projectName}}" }],
    "afterGenerate": [{ "action": "log", "message": "done {{projectName}}" }]
  }
}
```

**Allowlisted actions**

| action | Effect |
|--------|--------|
| `log` | Write `message` (Handlebars vars) via logger.info |

**Forbidden**

- Shell / process execution  
- Dynamic `import()` of plugin JS  
- Network I/O  
- Arbitrary filesystem writes outside generator pipeline  

Hooks bound to a plugin run only when the selected template id is declared in that plugin's `templates` array (or for built-in core when using package templates owned by core).

### Integrity (optional)

```json
{
  "integrity": {
    "algorithm": "sha256",
    "files": {
      "templates/hello-lib/template.json": "<hex>",
      "templates/hello-lib/README.md.hbs": "<hex>"
    }
  }
}
```

- Algorithm: only `sha256` supported  
- Paths: relative to plugin root; must not contain `..`  
- **`plugin.json` must not appear in `files`** (self-referential; rejected at discovery)  
- On mismatch or missing file: plugin **fails to load** (`PLUGIN_LOAD_ERROR`)  
- If `integrity` omitted: plugin loads without hash verification (user trust)  
- Generate with `aetheris plugins hash` (excludes `plugin.json` automatically)  

## Template pack (`template.json`)

| Field | Required |
|-------|----------|
| `id` | yes (should match folder name) |
| `name` | yes |
| `version` | yes |
| `description` | yes |
| `engine` | yes — must be `"handlebars"` |

## Resolution policy

1. Package templates (`templates/` in Aetheris package) are registered first.  
2. Plugin template roots are appended.  
3. On template id collision, **package wins**; a warning is logged.

## Integrity helper

```bash
aetheris plugins hash .aetheris/plugins/my-plugin
aetheris plugins hash .aetheris/plugins/my-plugin --write
```

`--write` merges the map into `plugin.json`. Prefer committing integrity for shared plugins.

## Security notes

See `docs/Security.md`. Local plugins are a **user trust boundary**. Prefer integrity hashes for shared/team plugins.

