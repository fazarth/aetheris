import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { HashPluginIntegrity } from '../application/hash-plugin-integrity.js';
import { DeclarativeHookRunner } from '../application/declarative-hook-runner.js';
import { GetVersion } from '../application/get-version.js';
import { InitProject } from '../application/init-project.js';
import { ListPlugins } from '../application/list-plugins.js';
import { ListTemplates } from '../application/list-templates.js';
import { LoadPlugins } from '../application/load-plugins.js';
import { PlanProject } from '../application/plan-project.js';
import { RunDoctor } from '../application/run-doctor.js';
import { ValidatePlugins } from '../application/validate-plugins.js';
import type {
  AetherisConfig,
  IFileSystem,
  IHookRunner,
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
import { NodeTreeHasher } from '../infrastructure/node-tree-hasher.js';
import { NodeFileSystem } from '../infrastructure/node-file-system.js';
import { createCorePlugin } from '../plugins/core-plugin.js';

export interface ApplicationContainer {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly engine: ITemplateEngine;
  readonly logger: ILogger;
  readonly plugins: IPluginRegistry;
  readonly config: AetherisConfig;
  readonly hooks: IHookRunner;
  readonly cwd: string;
  readonly pluginsRoot: string;
  readonly packageTemplatesRoot: string;
  readonly initProject: InitProject;
  readonly planProject: PlanProject;
  readonly getVersion: GetVersion;
  readonly listPlugins: ListPlugins;
  readonly listTemplates: ListTemplates;
  readonly runDoctor: RunDoctor;
  readonly validatePlugins: ValidatePlugins;
  readonly hashPluginIntegrity: HashPluginIntegrity;
}

export interface CreateContainerOptions {
  templatesRoot?: string;
  pluginsRoot?: string;
  logger?: ILogger;
  discoveries?: readonly IPluginDiscovery[];
  disableDefaultLocalDiscovery?: boolean;
  cwd?: string;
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
  const pluginsRoot =
    options.pluginsRoot ?? resolveDefaultPluginsRoot(fs, cwd);
  const engine = new HandlebarsTemplateEngine();
  const logger = options.logger ?? new ConsoleLogger();
  const registry = new InMemoryPluginRegistry();

  const discoveries: IPluginDiscovery[] = [...(options.discoveries ?? [])];
  if (!options.disableDefaultLocalDiscovery) {
    discoveries.push(new LocalPluginDiscovery(pluginsRoot));
  }

  await new LoadPlugins({
    registry,
    discoveries,
    logger,
    builtIns: [createCorePlugin()],
  }).execute();

  const templates = buildTemplateRepository(packageTemplatesRoot, registry);
  const hooks = new DeclarativeHookRunner(registry, engine, logger);
  const initDeps = { fs, templates, engine, logger, hooks };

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
    hooks,
    cwd,
    pluginsRoot,
    packageTemplatesRoot,
    initProject: new InitProject(initDeps),
    planProject: new PlanProject({ fs, templates, engine }),
    getVersion: new GetVersion(),
    listPlugins: new ListPlugins(registry),
    listTemplates: new ListTemplates(templates),
    runDoctor: new RunDoctor({
      fs,
      templates,
      plugins: registry,
      config,
      cwd,
      pluginsRoot,
      packageTemplatesRoot,
    }),
    validatePlugins: new ValidatePlugins(registry),
    hashPluginIntegrity: new HashPluginIntegrity(fs, new NodeTreeHasher()),
  };
}

/** Optional interactive prompt for missing non-secret description (stdlib only). */
export async function promptIfNeeded(
  question: string,
  current?: string,
): Promise<string | undefined> {
  if (current?.trim()) {
    return current;
  }
  if (!input.isTTY || !output.isTTY) {
    return current;
  }

  const rl = createInterface({ input, output });
  try {
    const answer = (await rl.question(question)).trim();
    return answer || undefined;
  } finally {
    rl.close();
  }
}
