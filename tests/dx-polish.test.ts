import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { createContainer } from '../src/composition/container.js';

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const templatesRoot = path.join(repoRoot, 'templates');

const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-dx-'));
  tempDirs.push(dir);
  return dir;
}

const silent = {
  info() {},
  warn() {},
  error() {},
  success() {},
};

describe('DX polish (doctor / validate / diff)', () => {
  it('doctor reports ok for healthy install', async () => {
    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
      cwd: await tempDir(),
    });

    const report = await container.runDoctor.execute();
    expect(report.ok).toBe(true);
    expect(report.checks.some((c) => c.id === 'templates-available' && c.status === 'ok')).toBe(
      true,
    );
    expect(report.checks.some((c) => c.id === 'node-version')).toBe(true);
  });

  it('validate plugins passes for built-in core', async () => {
    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });
    const report = container.validatePlugins.execute();
    expect(report.ok).toBe(true);
    expect(report.plugins.some((p) => p.id === 'core')).toBe(true);
  });

  it('planProject marks create vs change vs same', async () => {
    const parent = await tempDir();
    const target = path.join(parent, 'plan-app');

    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    // First generate fully
    await container.initProject.execute({
      projectName: 'plan-app',
      targetDirectory: target,
      templateId: 'default-ts-app',
      force: false,
      description: 'Plan demo',
    });

    // Corrupt one file
    await writeFile(path.join(target, 'README.md'), 'old', 'utf8');

    const plan = await container.planProject.execute({
      projectName: 'plan-app',
      targetDirectory: target,
      templateId: 'default-ts-app',
      force: true,
      description: 'Plan demo',
    });

    expect(plan.dryRun).toBe(true);
    const readme = plan.files.find((f) => f.path === 'README.md');
    expect(readme?.status).toBe('change');
    const main = plan.files.find((f) => f.path === 'src/main.ts');
    expect(main?.status).toBe('same');
    expect(plan.summary.change).toBeGreaterThanOrEqual(1);
    expect(plan.summary.same).toBeGreaterThan(0);
  });
});
