# Exit codes — Aetheris 1.0

| Code | When |
|------|------|
| **0** | Success |
| **1** | Failure: validation, I/O, missing template, plugin load/validate failure, doctor **FAIL**, uncaught error |

## Command notes

| Command | Success (0) | Failure (1) |
|---------|-------------|-------------|
| `init` (write) | Project created | Any `AetherisError` or unexpected error |
| `init --dry-run` | Plan printed; **no files written** | Same as init failures during plan |
| `init --diff` | Plan printed; **no files written** | Plan/validation failure. **Note:** exit **0** even when files would `change`/`create` (informational) |
| `doctor` | All checks `ok` or `warn` only | Any check `fail` |
| `plugins validate` | All loaded plugins ok | Any plugin has residual issues |
| `plugins list` / `templates list` | Listed (including empty plugins) | Unexpected error |
| `plugins hash` | JSON printed (or `--write` succeeded) | Not a plugin dir / I/O error |
| `--version` / `--help` | Printed | — |

Automation tips:

- CI generators: use `init --yes` (and non-TTY skips prompts automatically).
- To detect “would change” after `--diff`, parse stdout for `change` counts (exit code alone is not enough in 1.0).
