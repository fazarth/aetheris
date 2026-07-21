import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { createContainer } from '../src/composition/container.js';
import { TemplateNotFoundError } from '../src/domain/errors.js';

const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'aetheris-tpl-'));
  tempDirs.push(dir);
  return dir;
}

const silent = {
  info() {},
  warn() {},
  error() {},
  success() {},
};

async function writePluginWithTemplate(root: string): Promise<void> {
  const pluginDir = path.join(root, 'example-hello');
  const templateDir = path.join(pluginDir, 'templates', 'hello-lib');
  await mkdir(templateDir, { recursive: true });
  await writeFile(
    path.join(pluginDir, 'plugin.json'),
    JSON.stringify({
      id: 'example-hello',
      name: 'Example Hello',
      version: '0.1.0',
      description: 'demo',
      templates: ['hello-lib'],
    }),
    'utf8',
  );
  await writeFile(
    path.join(templateDir, 'template.json'),
    JSON.stringify({
      id: 'hello-lib',
      name: 'Hello Library',
      version: '0.1.0',
      description: 'mini',
      engine: 'handlebars',
    }),
    'utf8',
  );
  await writeFile(
    path.join(templateDir, 'README.md.hbs'),
    '# {{projectName}}\n\n{{description}}\n',
    'utf8',
  );
  await mkdir(path.join(templateDir, 'src'), { recursive: true });
  await writeFile(
    path.join(templateDir, 'src', 'index.js.hbs'),
    "console.log('{{projectName}}');\n",
    'utf8',
  );
}

describe('Plugin template packs', () => {
  it('lists package + plugin templates', async () => {
    const pluginsRoot = await tempDir();
    await writePluginWithTemplate(pluginsRoot);

    const container = await createContainer({
      logger: silent,
      pluginsRoot,
    });

    const templates = await container.listTemplates.execute();
    const ids = templates.map((t) => t.id);
    expect(ids).toContain('default-ts-app');
    expect(ids).toContain('hello-lib');

    const hello = templates.find((t) => t.id === 'hello-lib');
    expect(hello?.source).toBe('plugin:example-hello');
  });

  it('init uses a plugin template pack', async () => {
    const pluginsRoot = await tempDir();
    await writePluginWithTemplate(pluginsRoot);
    const outParent = await tempDir();
    const target = path.join(outParent, 'from-plugin');

    const container = await createContainer({
      logger: silent,
      pluginsRoot,
    });

    const result = await container.initProject.execute({
      projectName: 'from-plugin',
      targetDirectory: target,
      templateId: 'hello-lib',
      force: false,
      description: 'From plugin',
    });

    expect(result.templateId).toBe('hello-lib');
    expect(result.writtenFiles).toContain('README.md');
    expect(result.writtenFiles).toContain('src/index.js');

    const readme = await readFile(path.join(target, 'README.md'), 'utf8');
    expect(readme).toContain('from-plugin');
    expect(readme).toContain('From plugin');
  });

  it('unknown template still fails', async () => {
    const container = await createContainer({
      logger: silent,
      disableDefaultLocalDiscovery: true,
    });

    await expect(
      container.initProject.execute({
        projectName: 'x',
        targetDirectory: path.join(await tempDir(), 'x'),
        templateId: 'no-such-template',
        force: false,
      }),
    ).rejects.toBeInstanceOf(TemplateNotFoundError);
  });
});
