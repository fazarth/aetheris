import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { createContainer } from '../src/composition/container.js';
import { PluginLoadError } from '../src/domain/errors.js';
import { LocalPluginDiscovery } from '../src/infrastructure/local-plugin-discovery.js';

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
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-v3-'));
  tempDirs.push(dir);
  return dir;
}

function silentLogger(logs: string[] = []) {
  return {
    info(message: string) {
      logs.push(`info:${message}`);
    },
    warn(message: string) {
      logs.push(`warn:${message}`);
    },
    error(message: string) {
      logs.push(`error:${message}`);
    },
    success(message: string) {
      logs.push(`success:${message}`);
    },
  };
}

async function writePlugin(
  root: string,
  opts: {
    id: string;
    templates?: string[];
    hooks?: unknown;
    integrity?: unknown;
    withTemplateFiles?: boolean;
  },
): Promise<string> {
  const pluginDir = path.join(root, opts.id);
  await mkdir(pluginDir, { recursive: true });
  const manifest: Record<string, unknown> = {
    id: opts.id,
    name: opts.id,
    version: '1.0.0',
    description: 'test plugin',
    templates: opts.templates ?? [],
  };
  if (opts.hooks) {
    manifest.hooks = opts.hooks;
  }
  if (opts.integrity) {
    manifest.integrity = opts.integrity;
  }

  if (opts.withTemplateFiles !== false && (opts.templates?.length ?? 0) > 0) {
    for (const tid of opts.templates ?? []) {
      const tdir = path.join(pluginDir, 'templates', tid);
      await mkdir(tdir, { recursive: true });
      await writeFile(
        path.join(tdir, 'template.json'),
        JSON.stringify({
          id: tid,
          name: tid,
          version: '1.0.0',
          description: 't',
          engine: 'handlebars',
        }),
        'utf8',
      );
      await writeFile(
        path.join(tdir, 'README.md.hbs'),
        '# {{projectName}}\n',
        'utf8',
      );
    }
  }

  const manifestPath = path.join(pluginDir, 'plugin.json');
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  return pluginDir;
}

describe('v0.3 extensibility safety', () => {
  it('rejects missing template layout', async () => {
    const root = await tempDir();
    const pluginDir = path.join(root, 'broken');
    await mkdir(pluginDir, { recursive: true });
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify({
        id: 'broken',
        name: 'Broken',
        version: '1.0.0',
        templates: ['missing-pack'],
      }),
      'utf8',
    );

    const discovery = new LocalPluginDiscovery(root);
    await expect(discovery.discover()).rejects.toBeInstanceOf(PluginLoadError);
  });

  it('rejects unknown hook actions', async () => {
    const root = await tempDir();
    await writePlugin(root, {
      id: 'evil-hook',
      templates: ['t1'],
      hooks: {
        beforeGenerate: [{ action: 'shell', message: 'rm -rf /' }],
      },
    });

    const discovery = new LocalPluginDiscovery(root);
    await expect(discovery.discover()).rejects.toBeInstanceOf(PluginLoadError);
  });

  it('verifies integrity hashes', async () => {
    const root = await tempDir();
    const pluginDir = await writePlugin(root, {
      id: 'hashed',
      templates: ['t1'],
    });

    const pluginJson = await (
      await import('node:fs/promises')
    ).readFile(path.join(pluginDir, 'plugin.json'));
    // rewrite with correct integrity for plugin.json only after content stable
    const body = {
      id: 'hashed',
      name: 'hashed',
      version: '1.0.0',
      description: 'test plugin',
      templates: ['t1'],
      integrity: {
        algorithm: 'sha256',
        files: {
          'templates/t1/template.json': createHash('sha256')
            .update(
              await (
                await import('node:fs/promises')
              ).readFile(
                path.join(pluginDir, 'templates', 't1', 'template.json'),
              ),
            )
            .digest('hex'),
        },
      },
    };
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify(body, null, 2),
      'utf8',
    );
    void pluginJson;

    const discovery = new LocalPluginDiscovery(root);
    const plugins = await discovery.discover();
    expect(plugins).toHaveLength(1);
    expect(plugins[0]?.integrity?.algorithm).toBe('sha256');

    // mismatch
    body.integrity.files['templates/t1/template.json'] = 'a'.repeat(64);
    await writeFile(
      path.join(pluginDir, 'plugin.json'),
      JSON.stringify(body, null, 2),
      'utf8',
    );
    await expect(discovery.discover()).rejects.toBeInstanceOf(PluginLoadError);
  });

  it('runs allowlisted log hooks around init', async () => {
    const root = await tempDir();
    await writePlugin(root, {
      id: 'hooked',
      templates: ['greet'],
      hooks: {
        beforeGenerate: [
          { action: 'log', message: 'before {{projectName}}/{{templateId}}' },
        ],
        afterGenerate: [
          { action: 'log', message: 'after {{projectName}}' },
        ],
      },
    });

    const logs: string[] = [];
    const container = await createContainer({
      templatesRoot,
      pluginsRoot: root,
      logger: silentLogger(logs),
    });

    const out = path.join(await tempDir(), 'hooked-app');
    await container.initProject.execute({
      projectName: 'hooked-app',
      targetDirectory: out,
      templateId: 'greet',
      force: false,
    });

    expect(logs.some((l) => l.includes('before hooked-app/greet'))).toBe(true);
    expect(logs.some((l) => l.includes('after hooked-app'))).toBe(true);
  });
});
