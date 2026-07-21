# Security — Aetheris

## Threat model (v0.2+)

Aetheris is a **local CLI** that writes files from **local** package and plugin templates. Primary risks:

1. **Path traversal** via malicious project names, template relative paths, or plugin file maps  
2. **Overwrite** of existing user data  
3. **Unsafe template execution** (mitigated: Handlebars only; no JS eval; no shell post-steps)  
4. **Malicious local plugins** under `.aetheris/plugins` (user-controlled trust boundary)  
5. **Future remote packs** — supply chain (not enabled; integrity designed for local packs first)

## Controls

### Path & name validation

- Project names: single segment; alphanumeric start; `A-Za-z0-9._-` only; no `..`, `/`, `\`, null bytes; max 128 chars  
- Template relative paths: reject `..`, absolute paths, and leading `/`  
- Plugin ids: lowercase safe segment only  
- Refuse to write if target exists and is non-empty unless `--force`  
- `init --dry-run` never writes  

### Templates & plugins

- Package templates ship inside the repo/package  
- Local plugins are **metadata + static template files** only  
- **No dynamic import / eval of plugin JavaScript**  
- Hooks are **declarative** and only invoke a built-in allowlisted catalog  
- Optional integrity hashes on plugin packs verified at discovery (**never hash `plugin.json` itself**)  
- Application layer has no direct Node FS/crypto imports; hashing via `ITreeHasher`  
- Handlebars rendering only (`noEscape` for file generation; not a browser XSS surface)

### Secrets

- No API keys required for core commands  
- Never commit `.env` or credentials  
- Generated projects include `.gitignore` covering env files  

### Dependencies

- Minimal runtime surface: `commander`, `handlebars`  
- Prefer stdlib for FS, path, crypto  

### CLI output

- Do not print secrets  
- Errors include codes (`VALIDATION_ERROR`, `TARGET_EXISTS`, …) for automation  

## Trust boundary

| Source | Trust |
|--------|--------|
| Package `templates/` | Trusted (release artifact) |
| `./.aetheris/plugins` / `AETHERIS_PLUGINS_DIR` | **User-trusted local** — treat like code you chose to install |
| Remote URLs | **Not supported** |

## Incident / vulnerability handling

1. Reproduce with minimal fixture  
2. Patch validation / FS / integrity layer  
3. Add regression test  
4. Note in security section if released  

## Future considerations

- Remote packs only behind explicit checksum + signed manifest  
- Sandboxed post-generate process hooks (if ever needed)  
- Explicit trust policy file for third-party plugins  

## Out of scope security product features

Aetheris is not an IAM, WAF, or secrets-manager product.
