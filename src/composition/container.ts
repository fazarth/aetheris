import path from 'node:path';
import { GetVersion } from '../application/get-version.js';
import { InitProject } from '../application/init-project.js';
import { ListPlugins } from '../application/list-plugins.js';
import { ListTemplates } from '../application/list-templates.js';
import { LoadPlugins } from '../application/load-plugins.js';
import type {
  AetherisConfig,
  IFileSystem,
  ILogger,
  IPluginDiscovery,
  IPluginRegistry,
  ITemplateEngine,
  ITemplateRepository,
} from '../application/ports.js';
import { CompositeTemplateRepository } from '../infrastructure/composite-template-repository.js';
import { ConsoleLogger } from '../infrastructure/console-logger.js';
import { FileConfigLoader } from '../infrastructure/file-config-loader.js';
import { FileTemplateRepository } from '../infrastructure/file-template-repository.js';
import { HandlebarsTemplateEngine } from '../infrastructure/handlebars-template-engine.js';
import { InMemoryPluginRegistry } from '../infrastructure/in-memory-plugin-registry.js';
import { LocalPluginDiscovery } from '../infrastructure/local-plugin-discovery.js';
import { NodeFileSystem } from '../infrastructure/node-file-system.js';
import { createCorePlugin } from '../plugins/core-plugin.js';

export interface ApplicationContainer {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly engine: ITemplateEngine;
  readonly logger: ILogger;
  readonly plugins: IPluginRegistry;
  readonly config: AetherisConfig;
  readonly initProject: InitProject;
  readonly getVersion: GetVersion;
  readonly listPlugins: ListPlugins;
  readonly listTemplates: ListTemplates;
}

export interface CreateContainerOptions {
  templatesRoot?: string;
  pluginsRoot?: string;
  logger?: ILogger;
  discoveries?: readonly IPluginDiscovery[];
  disableDefaultLocalDiscovery?: boolean;
  /** Working directory for config + default plugin discovery (default: process.cwd()). */
  cwd?: string;
  /** Inject config in tests (skips file load). */
  config?: AetherisConfig;
}

function resolveDefaultPluginsRoot(fs: IFileSystem, cwd: string): string {
  if (process.env.AETHERIS_PLUGINS_DIR?.trim()) {
    return fs.resolve(process.env.AETHERIS_PLUGINS_DIR.trim());
  }
  return fs.resolve(cwd, '.aetheris', 'plugins');
}

function buildTemplateRepository(
  packageTemplatesRoot: string,
  registry: IPluginRegistry,
): CompositeTemplateRepository {
  const roots: FileTemplateRepository[] = [
    new FileTemplateRepository(packageTemplatesRoot, 'package'),
  ];

  const seen = new Set<string>();
  for (const plugin of registry.list()) {
    if (plugin.source !== 'local' || !plugin.rootPath) {
      continue;
    }
    const templatesDir = path.join(plugin.rootPath, 'templates');
    if (seen.has(templatesDir)) {
      continue;
    }
    seen.add(templatesDir);
    roots.push(
      new FileTemplateRepository(templatesDir, `plugin:${plugin.id}`),
    );
  }

  return new CompositeTemplateRepository(roots);
}

export async function createContainer(
  options: CreateContainerOptions = {},
): Promise<ApplicationContainer> {
  const fs = new NodeFileSystem();
  const cwd = options.cwd ?? process.cwd();
  const packageTemplatesRoot =
    options.templatesRoot ?? FileTemplateRepository.defaultRoot();
  const engine = new HandlebarsTemplateEngine();
  const logger = options.logger ?? new ConsoleLogger();
  const registry = new InMemoryPluginRegistry();

  const discoveries: IPluginDiscovery[] = [...(options.discoveries ?? [])];
  if (!options.disableDefaultLocalDiscovery) {
    const pluginsRoot =
      options.pluginsRoot ?? resolveDefaultPluginsRoot(fs, cwd);
    discoveries.push(new LocalPluginDiscovery(pluginsRoot));
  }

  await new LoadPlugins({
    registry,
    discoveries,
    logger,
    builtIns: [createCorePlugin()],
  }).execute();

  const templates = buildTemplateRepository(packageTemplatesRoot, registry);

  const packageIds = new Set(
    await new FileTemplateRepository(packageTemplatesRoot).listTemplateIds(),
  );
  for (const plugin of registry.list()) {
    if (plugin.source !== 'local') {
      continue;
    }
    for (const templateId of plugin.templates) {
      if (packageIds.has(templateId)) {
        logger.warn(
          `Plugin "${plugin.id}" template "${templateId}" is shadowed by package templates (package wins).`,
        );
      }
    }
  }

  const config =
    options.config ??
    (await new FileConfigLoader(fs, cwd, logger).load());

  return {
    fs,
    templates,
    engine,
    logger,
    plugins: registry,
    config,
    initProject: new InitProject({ fs, templates, engine, logger }),
    getVersion: new GetVersion(),
    listPlugins: new ListPlugins(registry),
    listTemplates: new ListTemplates(templates),
  };
}
