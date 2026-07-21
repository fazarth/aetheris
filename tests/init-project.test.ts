import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { createContainer } from '../src/composition/container.js';
import { TargetExistsError } from '../src/domain/errors.js';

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
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-'));
  tempDirs.push(dir);
  return dir;
}

describe('InitProject', () => {
  it('generates default-ts-app into a new directory', async () => {
    const parent = await tempDir();
    const target = path.join(parent, 'demo-app');
    const silent = {
      info() {},
      warn() {},
      error() {},
      success() {},
    };

    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    const result = await container.initProject.execute({
      projectName: 'demo-app',
      targetDirectory: target,
      templateId: 'default-ts-app',
      force: false,
      description: 'Demo project',
    });

    expect(result.projectName).toBe('demo-app');
    expect(result.writtenFiles.length).toBeGreaterThan(5);
    expect(result.writtenFiles).toContain('README.md');
    expect(result.writtenFiles).toContain('package.json');
    expect(result.writtenFiles).toContain('src/main.ts');
    expect(result.writtenFiles).toContain('.ai/AI_CONTEXT.md');
    expect(result.writtenFiles).toContain('.ai/CURRENT_SPRINT.md');
    expect(result.writtenFiles).toContain('.ai/AI_CHECKLIST.md');
    expect(result.writtenFiles).toContain('.ai/AI_REVIEW.md');
    expect(result.writtenFiles).toContain('docs/Vision.md');
    expect(result.writtenFiles).toContain('docs/PRD.md');
    expect(result.writtenFiles).toContain('docs/Coding-Guidelines.md');
    expect(result.writtenFiles).toContain('CHANGELOG.md');
    expect(result.writtenFiles).toContain('LICENSE');
    expect(result.writtenFiles).toContain('CONTRIBUTING.md');
    expect(result.writtenFiles).not.toContain('docs/CURRENT_SPRINT.md');
    expect(result.writtenFiles.some((f) => f.endsWith('.hbs'))).toBe(false);

    const readme = await readFile(path.join(target, 'README.md'), 'utf8');
    expect(readme).toContain('demo-app');
    expect(readme).toContain('Demo project');

    const pkg = JSON.parse(
      await readFile(path.join(target, 'package.json'), 'utf8'),
    ) as { name: string };
    expect(pkg.name).toBe('demo-app');

    const ctx = await readFile(path.join(target, '.ai/AI_CONTEXT.md'), 'utf8');
    expect(ctx).toContain('demo-app');
  });

  it('refuses non-empty target without force', async () => {
    const parent = await tempDir();
    const target = path.join(parent, 'occupied');
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, 'keep.txt'), 'x', 'utf8');

    const container = await createContainer({
      templatesRoot,
      logger: {
        info() {},
        warn() {},
        error() {},
        success() {},
      },
      disableDefaultLocalDiscovery: true,
    });

    await expect(
      container.initProject.execute({
        projectName: 'occupied',
        targetDirectory: target,
        templateId: 'default-ts-app',
        force: false,
      }),
    ).rejects.toBeInstanceOf(TargetExistsError);
  });
});
