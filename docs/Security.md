# Security — Aetheris

## Threat model (v0.1)

Aetheris is a **local CLI** that writes files based on local templates. Primary risks:

1. **Path traversal** via malicious project names or target paths  
2. **Overwrite** of existing user data  
3. **Prototype pollution / unsafe template execution** (mitigated by Handlebars, no arbitrary JS eval)  
4. **Future** remote templates (not in v0.1) — supply chain risk  

## Controls

### Path & name validation

- Project names must match a safe pattern (e.g. alphanumeric, dash, underscore; no `..`, no path separators)  
- Resolve target path and ensure it stays within the intended parent when applicable  
- Refuse to write if target exists and is non-empty unless `--force`  

### Templates

- v0.1 templates are **local, package-shipped** only  
- Do not execute shell scripts from templates automatically in v0.1  
- Handlebars logic-less rendering only  

### Secrets

- No API keys required for core commands  
- Never commit `.env` or credentials  
- Generated projects should include `.gitignore` covering env files  

### Dependencies

- Prefer minimal dependency surface  
- Review new deps for maintainer health and permissions  

### CLI output

- Do not print secrets  
- Errors should not leak absolute environment details unnecessarily (balance with debuggability)

## Incident / vulnerability handling

1. Reproduce with minimal fixture  
2. Patch validation / FS layer  
3. Add regression test  
4. Note in changelog / security section if released  

## Future considerations

- Checksums for remote template packs  
- Sandboxed post-generate hooks  
- Explicit trust model for third-party plugins  

## Out of scope security product features

Aetheris is not an IAM, WAF, or secrets-manager product.
