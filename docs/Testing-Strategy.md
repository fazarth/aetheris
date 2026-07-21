# Testing Strategy — Aetheris

Cross-references: [Coding-Guidelines.md](./Coding-Guidelines.md) · [Architecture.md](./Architecture.md) · [EXIT_CODES.md](./EXIT_CODES.md) · [RELEASE.md](./RELEASE.md)

---

## Goals

1. Protect the **public CLI contract** (`docs/COMPATIBILITY.md`).
2. Protect **security invariants** (path validation, no plugin code execution, integrity policy).
3. Keep feedback **fast** (full suite under a few seconds locally).
4. Enable **safe AI-assisted changes** — tests encode expected behavior.

---

## Test layers

| Layer | Location | What we prove |
|-------|----------|----------------|
| Domain unit | `tests/*project-name*`, `plugin-id` | Validation rules pure |
| Application / integration | `tests/init-project`, `generator-depth`, `plugins`, `extensibility`, `security` | Use cases + real FS temp dirs + templates |
| Infrastructure policy | `tests/hash-plugin`, integrity negatives | Hash/layout rules |
| DX / doctor / plan | `tests/dx-polish` | Doctor, validate, content-aware plan |
| CLI smoke | `tests/cli-smoke` | Spawn `dist` binary: version, help, doctor, dry-run, bad name |
| Pack smoke | `scripts/pack-smoke.sh` | `pnpm pack` → clean install → binary works |

We do **not** require a heavy E2E browser stack. This product is a CLI.

---

## Tooling

- **Vitest** — unit + integration (`pnpm test`).
- **tsc** — compile gate (`pnpm build` / `typecheck`).
- **CI** — Node 20 & 22, Ubuntu & Windows (`.github/workflows/ci.yml`).
- **prepack** — build + test before pack/publish.

---

## What must be tested when changing code

| Change | Minimum tests |
|--------|----------------|
| Domain validation | Unit cases for accept/reject |
| `init` / planner | Temp-dir generate + dry-run / force |
| Plugin discovery / integrity | Layout miss, traversal, `plugin.json` ban |
| CLI flags / exit behavior | CLI smoke or exit-code assertion |
| Templates content | Integration assert key files exist after init |
| Security control | Negative test that fails closed |

---

## Conventions

- Tests live under `tests/`, not colocated in `src/` (keeps `rootDir` clean for emit).
- Use real temp directories; clean up in `afterEach`.
- Prefer silent loggers in unit/integration; CLI smoke uses real stdout.
- Deterministic names; no network.

---

## Definition of done (testing)

- [ ] `pnpm test` green  
- [ ] `pnpm build` green  
- [ ] New failure mode has a regression test **or** documented waiver  
- [ ] Public contract change updates COMPATIBILITY + tests  

---

## Out of scope for this strategy

- Load/performance benchmarking suites  
- Mutation testing (optional later)  
- Cross-cloud deployment tests (not a cloud product)  
