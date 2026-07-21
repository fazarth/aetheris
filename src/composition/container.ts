import { GetVersion } from '../application/get-version.js';
import { InitProject } from '../application/init-project.js';
import { ListPlugins } from '../application/list-plugins.js';
import { LoadPlugins } from '../application/load-plugins.js';
import type {
  IFileSystem,
  ILogger,
  IPluginDiscovery,
  IPluginRegistry,
  ITemplateEngine,
  ITemplateRepository,
} from '../application/ports.js';
import { ConsoleLogger } from '../infrastructure/console-logger.js';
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
  readonly initProject: InitProject;
  readonly getVersion: GetVersion;
  readonly listPlugins: ListPlugins;
}

export interface CreateContainerOptions {
  templatesRoot?: string;
  pluginsRoot?: string;
  logger?: ILogger;
  /** Extra discoveries (tests). Built-in local discovery still added if pluginsRoot set. */
  discoveries?: readonly IPluginDiscovery[];
  /** Skip default local discovery under pluginsRoot / cwd. */
  disableDefaultLocalDiscovery?: boolean;
}

function resolveDefaultPluginsRoot(fs: IFileSystem): string {
  if (process.env.AETHERIS_PLUGINS_DIR?.trim()) {
    return fs.resolve(process.env.AETHERIS_PLUGINS_DIR.trim());
  }
  return fs.resolve(process.cwd(), '.aetheris', 'plugins');
}

export async function createContainer(
  options: CreateContainerOptions = {},
): Promise<ApplicationContainer> {
  const fs = new NodeFileSystem();
  const templates = new FileTemplateRepository(
    options.templatesRoot ?? FileTemplateRepository.defaultRoot(),
  );
  const engine = new HandlebarsTemplateEngine();
  const logger = options.logger ?? new ConsoleLogger();
  const registry = new InMemoryPluginRegistry();

  const discoveries: IPluginDiscovery[] = [...(options.discoveries ?? [])];
  if (!options.disableDefaultLocalDiscovery) {
    const pluginsRoot =
      options.pluginsRoot ?? resolveDefaultPluginsRoot(fs);
    discoveries.push(new LocalPluginDiscovery(pluginsRoot));
  }

  const loadPlugins = new LoadPlugins({
    registry,
    discoveries,
    logger,
    builtIns: [createCorePlugin()],
  });
  await loadPlugins.execute();

  return {
    fs,
    templates,
    engine,
    logger,
    plugins: registry,
    initProject: new InitProject({ fs, templates, engine, logger }),
    getVersion: new GetVersion(),
    listPlugins: new ListPlugins(registry),
  };
}
