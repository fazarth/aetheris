import { GetVersion } from '../application/get-version.js';
import { InitProject } from '../application/init-project.js';
import type {
  IFileSystem,
  ILogger,
  ITemplateEngine,
  ITemplateRepository,
} from '../application/ports.js';
import { ConsoleLogger } from '../infrastructure/console-logger.js';
import { FileTemplateRepository } from '../infrastructure/file-template-repository.js';
import { HandlebarsTemplateEngine } from '../infrastructure/handlebars-template-engine.js';
import { NodeFileSystem } from '../infrastructure/node-file-system.js';

export interface ApplicationContainer {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly engine: ITemplateEngine;
  readonly logger: ILogger;
  readonly initProject: InitProject;
  readonly getVersion: GetVersion;
}

export function createContainer(options?: {
  templatesRoot?: string;
  logger?: ILogger;
}): ApplicationContainer {
  const fs = new NodeFileSystem();
  const templates = new FileTemplateRepository(
    options?.templatesRoot ?? FileTemplateRepository.defaultRoot(),
  );
  const engine = new HandlebarsTemplateEngine();
  const logger = options?.logger ?? new ConsoleLogger();

  return {
    fs,
    templates,
    engine,
    logger,
    initProject: new InitProject({ fs, templates, engine, logger }),
    getVersion: new GetVersion(),
  };
}
