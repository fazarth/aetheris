import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { HashPluginIntegrity } from '../src/application/hash-plugin-integrity.js';
import { NodeFileSystem } from '../src/infrastructure/node-file-system.js';
import { LocalPluginDiscovery } from '../src/infrastructure/local-plugin-discovery.js';

const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-hash-'));
  tempDirs.push(dir);
  return dir;
}

describe('HashPluginIntegrity', () => {
  it('hashes plugin files; discovery accepts template-only integrity map', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'hashed-plugin');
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
    await writeFile(path.join(tdir, 'README.md'), 'hello', 'utf8');
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'hashed-plugin',
        name: 'Hashed',
        version: '1.0.0',
        templates: ['t1'],
      }),
      'utf8',
    );

    const hasher = new HashPluginIntegrity(new NodeFileSystem());
    const result = await hasher.execute(pluginDir);
    expect(result.fileCount).toBeGreaterThanOrEqual(2);
    expect(result.integrity.files['templates/t1/README.md']).toMatch(
      /^[a-f0-9]{64}$/,
    );

    // Self-referential plugin.json hashes are awkward; verify non-manifest files.
    const integrity = {
      algorithm: 'sha256' as const,
      files: Object.fromEntries(
        Object.entries(result.integrity.files).filter(([k]) => k !== 'plugin.json'),
      ),
    };
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify(
        {
          id: 'hashed-plugin',
          name: 'Hashed',
          version: '1.0.0',
          templates: ['t1'],
          integrity,
        },
        null,
        2,
      ),
      'utf8',
    );

    const plugins = await new LocalPluginDiscovery(root).discover();
    expect(plugins).toHaveLength(1);
    expect(plugins[0]?.integrity?.algorithm).toBe('sha256');
  });
});
