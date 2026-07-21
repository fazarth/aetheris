# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| 1.0.x / 0.4.x current main | Yes (best effort) |
| Older 0.x | Best effort only |

## Threat model

Aetheris is a **local CLI** that writes files from **local** package and plugin templates.

See `docs/Security.md` for controls (path validation, no plugin JS execution, integrity policy).

## Reporting

If you discover a vulnerability:

1. Prefer private disclosure to the maintainer (GitHub security advisory when the repo is public).
2. Include reproduction steps and impact.
3. Do not open a public issue with exploit details until a fix is available.

## Non-goals

Aetheris is not an IAM, WAF, or secrets manager. Local plugins are a **user trust boundary** — treat them like code you chose to run.
