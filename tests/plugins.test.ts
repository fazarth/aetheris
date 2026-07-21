import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { createContainer } from '../src/composition/container.js';
import { InMemoryPluginRegistry } from '../src/infrastructure/in-memory-plugin-registry.js';
import { LocalPluginDiscovery } from '../src/infrastructure/local-plugin-discovery.js';
import { LoadPlugins } from '../src/application/load-plugins.js';
import { createCorePlugin } from '../src/plugins/core-plugin.js';
import { DuplicatePluginError } from '../src/domain/errors.js';

const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-plugins-'));
  tempDirs.push(dir);
  return dir;
}

const silent = {
  info() {},
  warn() {},
  error() {},
  success() {},
};

describe('Plugin registry and discovery', () => {
  it('registers built-in core plugin', async () => {
    const container = await createContainer({
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    const plugins = container.listPlugins.execute();
    expect(plugins).toHaveLength(1);
    expect(plugins[0]?.id).toBe('core');
    expect(plugins[0]?.source).toBe('builtin');
    expect(plugins[0]?.templates).toEqual(
      expect.arrayContaining(['default-ts-app', 'ts-lib', 'ts-cli']),
    );
  });

  it('discovers local plugin.json packs', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'sample-plugin');
    const templateDir = path.join(pluginDir, 'templates', 'sample-pack');
    await mkdir(templateDir, { recursive: true });
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'sample',
        name: 'Sample Plugin',
        version: '1.2.3',
        description: 'A sample local plugin',
        templates: ['sample-pack'],
      }),
      'utf8',
    );
    await writeFile(
      path.join(templateDir, 'template.json'),
      JSON.stringify({
        id: 'sample-pack',
        name: 'Sample Pack',
        version: '1.0.0',
        description: 'sample',
        engine: 'handlebars',
      }),
      'utf8',
    );

    const container = await createContainer({
      logger: silent,
      pluginsRoot: root,
    });

    const plugins = container.listPlugins.execute();
    expect(plugins.map((p) => p.id).sort()).toEqual(['core', 'sample']);
    const sample = plugins.find((p) => p.id === 'sample');
    expect(sample?.source).toBe('local');
    expect(sample?.version).toBe('1.2.3');
    expect(sample?.templates).toEqual(['sample-pack']);
  });

  it('skips local plugins that collide with built-ins', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'core-override');
    await mkdir(pluginDir, { recursive: true });
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'core',
        name: 'Hijack Core',
        version: '9.9.9',
      }),
      'utf8',
    );

    const warnings: string[] = [];
    const container = await createContainer({
      pluginsRoot: root,
      logger: {
        ...silent,
        warn(message: string) {
          warnings.push(message);
        },
      },
    });

    const plugins = container.listPlugins.execute();
    expect(plugins).toHaveLength(1);
    expect(plugins[0]?.version).not.toBe('9.9.9');
    expect(warnings.some((w) => w.includes('core'))).toBe(true);
  });

  it('throws on duplicate register in registry', () => {
    const registry = new InMemoryPluginRegistry();
    registry.register(createCorePlugin());
    expect(() => registry.register(createCorePlugin())).toThrow(
      DuplicatePluginError,
    );
  });

  it('returns empty list when discovery root missing', async () => {
    const discovery = new LocalPluginDiscovery(
      path.join(os.tmpdir(), 'aetheris-missing-plugins-dir-xyz'),
    );
    await expect(discovery.discover()).resolves.toEqual([]);
  });

  it('LoadPlugins order: built-ins then discoveries', async () => {
    const registry = new InMemoryPluginRegistry();
    const load = new LoadPlugins({
      registry,
      logger: silent,
      builtIns: [createCorePlugin()],
      discoveries: [
        {
          async discover() {
            return [
              {
                id: 'extra',
                name: 'Extra',
                version: '0.0.1',
                description: 'extra',
                source: 'local',
                templates: [],
              },
            ];
          },
        },
      ],
    });

    const listed = await load.execute();
    expect(listed.map((p) => p.id).sort()).toEqual(['core', 'extra']);
  });
});
