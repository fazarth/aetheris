# Deployment & Distribution — Aetheris

Cross-references: [RELEASE.md](./RELEASE.md) · [Environment.md](./Environment.md) · [COMPATIBILITY.md](./COMPATIBILITY.md) · [Tech-Stack.md](./Tech-Stack.md)

Aetheris is a **local CLI**, not a hosted service. “Deployment” means **building, packaging, and distributing the binary package**.

---

## Artifacts

| Artifact | How produced | Consumers |
|----------|--------------|-----------|
| `dist/**` | `pnpm build` (`tsc`) | Local `pnpm aetheris` / `node dist/...` |
| npm package | `pnpm pack` / `npm publish` | Global or project `aetheris` bin |
| Git source | clone | Contributors |

Package contents are controlled by `package.json` `files` (dist, templates, docs, `.ai`, scripts, license, changelog, security, contributing).

---

## Runtime requirements

- **Node.js ≥ 20**
- OS: Windows, macOS, Linux
- No database, no cloud credentials for core commands
- Core `init` works **offline** once the package is installed

---

## Install paths

### Development (this monorepo)

```bash
pnpm install
pnpm build
pnpm aetheris --version
```

### From tarball / npm (consumers)

```bash
npm install -g aetheris   # or local devDependency
aetheris doctor
aetheris init my-app --yes
```

### Verify a release candidate

```bash
pnpm pack:smoke   # pack → clean install → version/doctor/init --dry-run
```

See [RELEASE.md](./RELEASE.md).

---

## Environments

| Environment | Purpose |
|-------------|---------|
| Contributor machine | Dev + test |
| CI (GitHub Actions) | test + build on Node 20/22 |
| Consumer machine | Run published CLI |

There is **no** staging SaaS or multi-tenant deploy topology.

---

## Rollback

- Consumers: install previous package version (`npm install -g aetheris@<version>`).
- Maintainers: revert git tag / publish previous version; follow semver ([COMPATIBILITY.md](./COMPATIBILITY.md)).

---

## Security notes for distribution

- Never publish secrets; no `.env` in package.
- Templates and docs are part of the trust root for generators.
- Local plugins remain **outside** the package; consumers supply them.

---

## Future (out of 1.0 scope)

- Signed releases / provenance attestations  
- Homebrew / scoop formulas  
- Container image for CI-only use  
