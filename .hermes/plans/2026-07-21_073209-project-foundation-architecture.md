# Aetheris Project Foundation — Architecture Plan

> **For Hermes:** Architecture-only. Do **not** implement until explicit user approval.
> After approval, use subagent-driven-development task-by-task.

**Goal:** Establish an enterprise-grade, AI-readable foundation for Aetheris — an extensible CLI that generates production-ready software project foundations for AI-assisted development.

**Architecture:** Modular Monolith (Node.js + TypeScript CLI), Clean Architecture layers, Provider + Plugin extension points, Convention over Configuration, Handlebars templates.

**Tech Stack (v0.1.0 locked by protocol):** Node.js, TypeScript, Commander (CLI), Handlebars (templates). No cloud, auth, DB, dashboard, billing, AI chat, or microservices in this phase.

---

## 1. Current Context / Assumptions

### Observed state
- Path: `E:\Kerjaan\Code\Live\aetheris`
- Repo is **empty** (no files, no git history, no package.json).
- Protocol and target tree were provided in-session (not yet on disk).
- Phase: **Architecture** · Milestone: **Project Foundation** · Version: **0.1.0**

### Assumptions (confirm or correct)
1. Greenfield bootstrap is intentional; nothing to migrate.
2. Package manager default: **pnpm** (fast, strict); fallback npm if preferred.
3. Module system: **ESM** (`"type": "module"`) with TypeScript.
4. Package name: `@aetheris/cli` or `aetheris` (binary name: `aetheris`).
5. License: MIT unless specified otherwise.
6. First vertical slice after docs: `aetheris init <name>` scaffolding a minimal target project from templates.
7. Windows is a first-class OS (user environment); also support macOS/Linux.

### Explicit out of scope (v0.1 / foundation)
Cloud · Authentication · Database · Dashboard · Billing · AI Chat · Microservices

---

## 2. Analysis (before any code)

### What Aetheris is
An **AI Software Engineering Framework** delivered as a **CLI generator**: it emits standardized project skeletons (structure, docs, architecture, coding standards, AI context, workflow) so any AI coding assistant can onboard with minimal extra context.

### What success looks like (foundation)
1. Any engineer or AI can open the repo and understand purpose, architecture, and next work from `.ai/` + `docs/` alone.
2. Folder structure, principles, and ADRs are fixed and non-negotiable without new ADRs.
3. CLI skeleton exists with DI-ready composition root and plugin/provider seams (even if only one built-in plugin).
4. At least one generator path works end-to-end (e.g. `init` → files on disk from templates).
5. Tests + docs + examples ship with every feature.

### Risks
| Risk | Impact | Mitigation |
|------|--------|------------|
| Over-engineering plugins before first generator works | Delay, dead abstractions | Vertical slice first; plugins as interfaces + one no-op/built-in |
| Docs drift from code | AI assistants misbehave | Checklist gate: docs/roadmap/ADR update required per feature |
| Template explosion | Unmaintainable generators | Single core template + composition (partials, feature flags) |
| Hardcoded paths/config | Breaks multi-OS, monorepo use | Config provider + path abstraction from day one |
| Scope creep into “AI product” | Violates out-of-scope | Hard reject auth/cloud/DB/dashboard in reviews |
| Empty ADR set | Undocumented decisions | Seed ADRs for stack, modular monolith, plugin model |

### Open questions (need answers before implementation)
1. **Package identity:** npm name + binary name? Scoped (`@aetheris/cli`) or flat (`aetheris`)?
2. **Package manager:** pnpm / npm / yarn?
3. **License** and author/org metadata?
4. **First generator target:** generic TypeScript library, Node API, full-stack stub, or “Aetheris meta” (dogfood)?
5. **Config format for generated projects:** YAML, JSON, or both?
6. **Test runner:** Vitest (preferred) vs Jest?
7. **Strict monorepo now?** Single package for v0.1 vs packages (`cli`, `core`, `templates`)?

**Recommendation if unanswered:** single package `aetheris`, binary `aetheris`, pnpm, MIT, Vitest, first generator = **TypeScript modular-monolith app skeleton** matching Aetheris’s own conventions (dogfooding).

---

## 3. Proposed Architecture

### 3.1 Style: Modular Monolith + Clean Architecture

```
┌─────────────────────────────────────────────┐
│                 Interfaces                   │
│  CLI (Commander) · Config files · Plugins    │
├─────────────────────────────────────────────┤
│              Application                     │
│  Use cases: InitProject, ListTemplates, …    │
├─────────────────────────────────────────────┤
│                Domain                        │
│  Project, Template, Manifest, Plugin contracts│
├─────────────────────────────────────────────┤
│            Infrastructure                    │
│  FS, Handlebars, Path, Logger, Plugin loader  │
└─────────────────────────────────────────────┘
```

- **Domain:** pure types + rules; no Node FS, no Commander.
- **Application:** orchestrates use cases; depends on ports (interfaces).
- **Infrastructure:** implements ports (fs, templates, plugins).
- **Interfaces/CLI:** thin adapters; parse argv → call use case → render output.

### 3.2 Extension model
- **Provider Pattern:** e.g. `ITemplateProvider`, `IFileSystem`, `ILogger`, `IConfigProvider`.
- **Plugin Architecture:** plugins register commands, template packs, and hooks (`beforeGenerate`, `afterGenerate`).
- **DI:** composition root in `src/main.ts` / `src/composition/container.ts` — no service locator scatter.
- **Convention over Configuration:** sensible defaults; override via `aetheris.config.*` later (not required for first slice).

### 3.3 Target repository layout (protocol-aligned)

```
Aetheris/
├── .ai/
│   ├── AI_CONTEXT.md
│   ├── AI_RULES.md
│   ├── AI_WORKFLOW.md
│   ├── AI_CHECKLIST.md
│   ├── AI_REVIEW.md
│   └── PROMPT_MASTER.md
├── docs/
│   ├── Vision.md
│   ├── Product-Scope.md
│   ├── PRD.md
│   ├── Architecture.md
│   ├── Tech-Stack.md
│   ├── Roadmap.md
│   ├── Security.md
│   └── ADR/
│       ├── 0001-record-architecture-decisions.md
│       ├── 0002-modular-monolith.md
│       ├── 0003-typescript-node-cli.md
│       ├── 0004-handlebars-templates.md
│       └── 0005-plugin-provider-model.md
├── prompts/
│   ├── 01-Architect.md
│   ├── 02-Planning.md
│   ├── 03-Implementation.md
│   ├── 04-CodeReview.md
│   └── 05-Refactor.md
├── templates/                 # Source template packs for generators
│   └── default-ts-app/
├── src/
│   ├── domain/
│   ├── application/
│   ├── infrastructure/
│   ├── interfaces/cli/
│   ├── plugins/
│   └── composition/
├── tests/
├── examples/
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

**Rule:** Do not rename this architecture without ADR + approval.

### 3.4 CLI surface (foundation)

| Command | Purpose | Phase |
|---------|---------|--------|
| `aetheris --version` | Version | M0 |
| `aetheris --help` | Help | M0 |
| `aetheris init <name>` | Generate project foundation | M1 |
| `aetheris doctor` | Env/path checks | M1 optional |
| `aetheris plugins list` | List loaded plugins | M2 |

### 3.5 Generation pipeline (design)

1. Resolve template pack (default or flag).
2. Load manifest (`template.json` / `aetheris.template.yaml`).
3. Collect variables (name, description, license, …).
4. Run `beforeGenerate` hooks.
5. Render files via Handlebars; write via `IFileSystem`.
6. Run `afterGenerate` hooks.
7. Print next steps (docs-first for generated project).

### 3.6 Quality gates (every feature)
- Documentation updated
- Tests added
- Example or fixture updated
- Future considerations noted
- Roadmap status updated
- ADR if decision changed

---

## 4. Milestone breakdown

### M0 — Documentation & Decision Spine (no product code required)
**Objective:** Repo is AI-navigable; architecture frozen in writing.

Tasks (bite-sized):
1. `git init` + `.gitignore` (Node/TS/Windows)
2. Seed `README.md` (what/why/status/how to contribute)
3. Seed all `.ai/*` from protocol (context, rules, workflow, checklist, review, prompt master)
4. Seed `docs/Vision.md`, `Product-Scope.md`, `PRD.md`, `Architecture.md`, `Tech-Stack.md`, `Roadmap.md`, `Security.md`
5. Seed `docs/ADR/0001`–`0005` as above
6. Seed `prompts/01`–`05`
7. Empty `templates/`, `src/`, `tests/`, `examples/` placeholders with README stubs
8. Verify: new AI session can answer “what is Aetheris / architecture / out of scope” from docs alone

### M1 — CLI Runtime Skeleton + `init`
**Objective:** Runnable CLI; one end-to-end generate.

Tasks (after M0 approval to code):
1. `package.json`, `tsconfig`, Vitest, ESLint/Prettier (minimal)
2. Composition root + ports (`IFileSystem`, `ITemplateEngine`, `ILogger`)
3. Commander bootstrap + `version`/`help`
4. Domain models: `ProjectName`, `TemplateManifest`
5. Use case: `InitProject`
6. Handlebars adapter + default template pack (minimal TS app + `.ai` + `docs` stubs)
7. Tests: unit (domain) + integration (temp dir generate)
8. `examples/` sample output or script
9. Update docs + roadmap checkboxes

### M2 — Plugin seam (still modular monolith)
1. Plugin interface + discovery (local folder)
2. Built-in plugin packaging default template
3. `plugins list`
4. Docs + ADR refinement if needed

### Later (not foundation)
- Multiple template packs, interactive prompts, config files, remote templates, etc.

---

## 5. Files likely to change (first implementation wave)

| Path | Action |
|------|--------|
| `.ai/*` | Create |
| `docs/*` + `docs/ADR/*` | Create |
| `prompts/*` | Create |
| `README.md`, `LICENSE`, `.gitignore` | Create |
| `package.json`, `tsconfig*.json`, `vitest.config.ts` | Create (M1) |
| `src/**` | Create (M1) |
| `templates/default-ts-app/**` | Create (M1) |
| `tests/**` | Create (M1) |

---

## 6. Tests / validation

### M0 validation
- [ ] Directory tree matches protocol
- [ ] `.ai/AI_CONTEXT.md` states version, phase, milestone, out-of-scope
- [ ] `docs/Architecture.md` describes layers + extension points
- [ ] At least 5 ADRs exist and are referenced from Architecture
- [ ] Roadmap shows M0/M1/M2 with clear done criteria

### M1 validation
- [ ] `pnpm install && pnpm build` succeeds on Windows
- [ ] `node dist/cli.js --version` → `0.1.0`
- [ ] `aetheris init demo` creates expected files in `./demo`
- [ ] `pnpm test` green
- [ ] Generated project includes `.ai/` + `docs/` skeleton

---

## 7. Trade-offs

| Choice | Benefit | Cost |
|--------|---------|------|
| Modular monolith vs multi-package monorepo | Simpler v0.1, fewer publish edges | Later split if packages grow |
| Handlebars vs custom AST | Mature, AI-familiar, partials | Less type-safe templates |
| Commander vs custom parser | Standard, documented | Another dep (acceptable; explained) |
| Docs-first empty src | Aligns with protocol; AI safety | No demo binary until M1 |
| Plugins early (interfaces only) | Extensibility without rewrite | Slight indirection cost |

---

## 8. Recommended decision for approval

**Approve M0 execution** (docs + ADR + tree only), then pause for review before M1 code.

Optional approvals to pre-clear M1 defaults:
- Package manager: **pnpm**
- Test runner: **Vitest**
- Package/binary: **`aetheris`**
- First template: **default TypeScript modular app** with `.ai` + `docs`
- Module: **ESM TypeScript**

---

## 9. What we will NOT do without approval
- Write application/runtime code
- Add dependencies beyond what ADRs allow
- Expand into out-of-scope product areas
- Rename architecture or invent alternate folder trees

---

## 10. Approval checklist (user)

Please reply with approvals / changes:

- [ ] Architecture (modular monolith + clean layers + provider/plugin) accepted
- [ ] Repo layout accepted
- [ ] M0 scope accepted (docs spine first)
- [ ] Defaults (pnpm / Vitest / `aetheris` / ESM / default-ts-app) accepted or overridden
- [ ] Answers to open questions (section 2)
- [ ] Permission to execute **M0 only** / **M0+M1** / **full plan**
