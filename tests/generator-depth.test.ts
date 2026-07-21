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
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-v2-'));
  tempDirs.push(dir);
  return dir;
}

const silent = {
  info() {},
  warn() {},
  error() {},
  success() {},
};

describe('0.2 generator depth', () => {
  it('lists package templates including ts-lib and ts-cli', async () => {
    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    const ids = (await container.listTemplates.execute()).map((t) => t.id);
    expect(ids).toEqual(
      expect.arrayContaining(['default-ts-app', 'ts-lib', 'ts-cli']),
    );
  });

  it('dry-run does not write files', async () => {
    const parent = await tempDir();
    const target = path.join(parent, 'dry-app');

    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    const result = await container.initProject.execute({
      projectName: 'dry-app',
      targetDirectory: target,
      templateId: 'default-ts-app',
      force: false,
      dryRun: true,
    });

    expect(result.dryRun).toBe(true);
    expect(result.writtenFiles.length).toBeGreaterThan(5);
    expect(result.writtenFiles).toContain('README.md');
    expect(result.writtenFiles).toContain('docs/ADR/0001-record-architecture-decisions.md');

    const exists = await container.fs.exists(target);
    expect(exists).toBe(false);
  });

  it('init ts-lib and ts-cli templates', async () => {
    const parent = await tempDir();
    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    const libTarget = path.join(parent, 'my-lib');
    const lib = await container.initProject.execute({
      projectName: 'my-lib',
      targetDirectory: libTarget,
      templateId: 'ts-lib',
      force: false,
    });
    expect(lib.templateId).toBe('ts-lib');
    expect(lib.dryRun).toBe(false);
    expect(lib.writtenFiles).toContain('src/index.ts');
    expect(lib.writtenFiles).toContain('docs/ADR/0002-library-package-shape.md');
    expect(lib.writtenFiles).toContain('docs/Coding-Guidelines.md');
    expect(lib.writtenFiles).toContain('docs/Security.md');
    expect(lib.writtenFiles).toContain('CONTRIBUTING.md');

    const cliTarget = path.join(parent, 'my-cli');
    const cli = await container.initProject.execute({
      projectName: 'my-cli',
      targetDirectory: cliTarget,
      templateId: 'ts-cli',
      force: false,
    });
    expect(cli.templateId).toBe('ts-cli');
    expect(cli.writtenFiles).toContain('src/cli.ts');
    expect(cli.writtenFiles).toContain('docs/ADR/0002-thin-cli-adapter.md');
    expect(cli.writtenFiles).toContain('docs/Coding-Guidelines.md');
    expect(cli.writtenFiles).toContain('docs/Environment.md');
    expect(cli.writtenFiles).toContain('CONTRIBUTING.md');
  });

  it('loads aetheris.config.json defaults', async () => {
    const cwd = await tempDir();
    await writeFile(
      path.join(cwd, 'aetheris.config.json'),
      JSON.stringify({
        template: 'ts-lib',
        directory: './out',
        description: 'From config',
      }),
      'utf8',
    );

    const container = await createContainer({
      templatesRoot,
      logger: silent,
      disableDefaultLocalDiscovery: true,
      cwd,
    });

    expect(container.config.template).toBe('ts-lib');
    expect(container.config.directory).toBe('./out');
    expect(container.config.description).toBe('From config');
  });

  it('ignores invalid config json with empty defaults', async () => {
    const cwd = await tempDir();
    await writeFile(path.join(cwd, 'aetheris.config.json'), '{not-json', 'utf8');
    const warnings: string[] = [];

    const container = await createContainer({
      templatesRoot,
      disableDefaultLocalDiscovery: true,
      cwd,
      logger: {
        ...silent,
        warn(message: string) {
          warnings.push(message);
        },
      },
    });

    expect(container.config).toEqual({});
    expect(warnings.some((w) => w.includes('aetheris.config.json'))).toBe(true);
  });
});
