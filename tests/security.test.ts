import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { HashPluginIntegrity } from '../src/application/hash-plugin-integrity.js';
import { NodeFileSystem } from '../src/infrastructure/node-file-system.js';
import { NodeTreeHasher } from '../src/infrastructure/node-tree-hasher.js';
import { LocalPluginDiscovery } from '../src/infrastructure/local-plugin-discovery.js';
import { PluginLoadError } from '../src/domain/errors.js';
import { FileTemplateRepository } from '../src/infrastructure/file-template-repository.js';
import { fileURLToPath } from 'node:url';

const tempDirs: string[] = [];
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatesRoot = path.join(repoRoot, 'templates');

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-sec-'));
  tempDirs.push(dir);
  return dir;
}

describe('Security regressions', () => {
  it('rejects integrity maps that include plugin.json', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'bad');
    const tdir = path.join(pluginDir, 'templates', 't1');
    await mkdir(tdir, { recursive: true });
    await writeFile(
      path.join(tdir, 'template.json'),
      JSON.stringify({
        id: 't1',
        name: 't1',
        version: '1.0.0',
        description: 't',
        engine: 'handlebars',
      }),
      'utf8',
    );
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'bad',
        name: 'bad',
        version: '1.0.0',
        templates: ['t1'],
        integrity: {
          algorithm: 'sha256',
          files: {
            'plugin.json': 'a'.repeat(64),
          },
        },
      }),
      'utf8',
    );

    await expect(new LocalPluginDiscovery(root).discover()).rejects.toBeInstanceOf(
      PluginLoadError,
    );
  });

  it('rejects integrity path traversal', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'trav');
    await mkdir(path.join(pluginDir, 'templates', 't1'), { recursive: true });
    await writeFile(
      path.join(pluginDir, 'templates', 't1', 'template.json'),
      JSON.stringify({
        id: 't1',
        name: 't1',
        version: '1.0.0',
        description: 't',
        engine: 'handlebars',
      }),
      'utf8',
    );
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'trav',
        name: 'trav',
        version: '1.0.0',
        templates: ['t1'],
        integrity: {
          algorithm: 'sha256',
          files: {
            '../secret': 'b'.repeat(64),
          },
        },
      }),
      'utf8',
    );

    await expect(new LocalPluginDiscovery(root).discover()).rejects.toBeInstanceOf(
      PluginLoadError,
    );
  });

  it('rejects template relative path traversal on read', async () => {
    const repo = new FileTemplateRepository(templatesRoot, 'package');
    await expect(
      repo.readTemplateFile('default-ts-app', '../package.json'),
    ).rejects.toThrow();
  });

  it('hash tool excludes plugin.json by policy', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'hp');
    const tdir = path.join(pluginDir, 'templates', 't1');
    await mkdir(tdir, { recursive: true });
    await writeFile(
      path.join(tdir, 'template.json'),
      JSON.stringify({
        id: 't1',
        name: 't1',
        version: '1.0.0',
        description: 't',
        engine: 'handlebars',
      }),
      'utf8',
    );
    await writeFile(path.join(tdir, 'README.md'), 'x', 'utf8');
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'hp',
        name: 'hp',
        version: '1.0.0',
        templates: ['t1'],
      }),
      'utf8',
    );

    const result = await new HashPluginIntegrity(
      new NodeFileSystem(),
      new NodeTreeHasher(),
    ).execute(pluginDir);

    expect(result.integrity.files['plugin.json']).toBeUndefined();
    expect(result.integrity.files['templates/t1/README.md']).toMatch(
      /^[a-f0-9]{64}$/,
    );

    // discovery accepts hash output as-is
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify(
        {
          id: 'hp',
          name: 'hp',
          version: '1.0.0',
          templates: ['t1'],
          integrity: result.integrity,
        },
        null,
        2,
      ),
      'utf8',
    );
    const plugins = await new LocalPluginDiscovery(root).discover();
    expect(plugins).toHaveLength(1);
  });
});
