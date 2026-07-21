# Security — Aetheris

Cross-references: [SECURITY.md](../SECURITY.md) (reporting) · [Known-Limitations.md](./Known-Limitations.md) · [Coding-Guidelines.md](./Coding-Guidelines.md) · [PLUGIN_LAYOUT.md](./PLUGIN_LAYOUT.md)

---

## 1. Threat model (Aetheris CLI)

Aetheris is a **local CLI** that writes files from **local** package and plugin templates.

| Risk | Mitigation |
|------|------------|
| Path traversal (names, template paths, integrity paths) | Validation; reject `..` / absolutes |
| Overwrite of user data | Non-empty target requires `--force` |
| Unsafe template execution | Handlebars only; no JS eval; no shell hooks |
| Malicious local plugins | User trust boundary; optional integrity; no dynamic JS |
| Remote supply chain | Remote packs **not supported** |

### CLI controls (summary)

- Project names: single safe segment  
- Plugin ids: lowercase safe segment  
- Integrity maps: sha256; **must not** include `plugin.json`  
- Application layer: no direct Node FS/crypto (via ports)  
- Minimal dependencies: `commander`, `handlebars`  
- No API keys required for core commands  

### Trust boundary

| Source | Trust |
|--------|--------|
| Package `templates/` | Trusted release artifact |
| Local plugins | **User-trusted** (like code you install) |
| Remote URLs | Not supported |

---

## 2. Security baseline for **generated** applications

Generated projects start early-stage. Apply these as **defaults to grow into**, not a full enterprise program on day one.

### Authentication

- Prefer proven libraries over custom crypto.  
- Store password hashes with modern KDFs (e.g. Argon2/bcrypt) if passwords exist.  
- Prefer session cookies **httpOnly + Secure + SameSite** or short-lived access tokens + refresh rotation.  
- Never log credentials or session tokens.

### Authorization

- Enforce authorization on the **server** (or use-case layer), not only in UI.  
- Default deny; grant least privilege.  
- Document roles/permissions when introduced (ADR if model is non-trivial).

### Secrets

- Never commit secrets; use `.env` locally (gitignored) and a secret manager in real deploys.  
- Inject secrets via environment; do not bake into client bundles.  
- Rotate keys when leaked; treat `.env.example` as non-secret keys only.

### Input validation

- Validate at trust boundaries (HTTP handlers, CLI args, job payloads).  
- Prefer allowlists over blocklists for enums/ids.  
- Parameterize all database queries (no string-concat SQL).

### File upload (when added)

- Limit size and MIME/extension allowlist.  
- Store outside web root; randomize object names.  
- Scan or re-encode images when threat model requires.  
- Never trust client-provided paths.

### Logging & audit

- Log security-relevant events (auth failure, permission deny, admin actions) without PII/secrets.  
- Retain audit logs for sensitive admin actions when the product needs compliance.  
- Do not log full request bodies by default.

### Dependencies

- Keep lockfiles committed.  
- Review updates; prioritize security patches.  
- Run `pnpm audit` / equivalent before releases.

### OWASP-oriented checklist (web apps)

When a generated app becomes a web service, track:

1. Broken access control  
2. Cryptographic failures  
3. Injection  
4. Insecure design  
5. Security misconfiguration  
6. Vulnerable components  
7. Auth failures  
8. Integrity failures  
9. Logging/monitoring failures  
10. SSRF  

Map each relevant item to a concrete control in your app’s Security.md as features land.

---

## 3. Incident handling

1. Reproduce with minimal fixture  
2. Patch validation / dependency / config  
3. Add regression test  
4. CHANGELOG / security note if released  

---

## 4. Out of scope for Aetheris-the-product

Aetheris is not an IAM, WAF, or secrets-manager product. It **generates foundations** that help teams implement the above consistently.
