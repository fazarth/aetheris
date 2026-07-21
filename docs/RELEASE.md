# Release process — Aetheris

## Preconditions

1. Architecture and feature scope frozen for the release line.
2. `docs/COMPATIBILITY.md` matches shipped CLI.
3. CHANGELOG section drafted for the version.
4. Working tree clean except intentional release commits.

## Automated gates

```bash
pnpm install
pnpm test
pnpm build
pnpm aetheris --version
pnpm aetheris doctor
# Pack install smoke (required for 1.0 / RC):
bash scripts/pack-smoke.sh
```

CI (GitHub Actions) runs `pnpm test` + `pnpm build` on Node 20 and 22.

`prepack` runs `pnpm build && pnpm test` before `pnpm pack` / publish.

## Version bump

1. Set `"version"` in `package.json` (single source; CLI reads it at runtime).
2. Update `CHANGELOG.md`.
3. Update `.ai/AI_CONTEXT.md` version/milestone if needed.
4. Update `docs/Roadmap.md` release row.

## Git tag

```bash
git tag -a v1.0.0 -m "v1.0.0"
git push origin v1.0.0   # when remote exists
```

## npm publish (optional)

```bash
pnpm pack
# inspect tarball, then:
npm publish --access public
```

Only publish after pack-smoke passes.

## Hotfix (1.0.x)

- PATCH only: bug/security/docs.
- No new commands, templates, or plugin powers without MINOR+ and COMPATIBILITY update.
