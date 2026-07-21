import { Command } from 'commander';
import path from 'node:path';
import { AetherisError } from '../../domain/errors.js';
import type { ApplicationContainer } from '../../composition/container.js';
import { DEFAULT_TEMPLATE_ID } from '../../version.js';

export function buildProgram(container: ApplicationContainer): Command {
  const program = new Command();

  program
    .name('aetheris')
    .description(
      'AI Software Engineering Framework — generate production-ready project foundations',
    )
    .version(container.getVersion.execute(), '-V, --version', 'output the version number');

  program
    .command('init')
    .description('Generate a new project foundation from a template')
    .argument('<name>', 'project name (single path segment)')
    .option('-t, --template <id>', 'template id', DEFAULT_TEMPLATE_ID)
    .option('-d, --directory <path>', 'parent directory (default: cwd)')
    .option('--description <text>', 'project description')
    .option('-f, --force', 'allow non-empty target directory', false)
    .action(async (name: string, options: {
      template: string;
      directory?: string;
      description?: string;
      force?: boolean;
    }) => {
      const parent = options.directory
        ? container.fs.resolve(options.directory)
        : container.fs.resolve(process.cwd());
      const targetDirectory = path.join(parent, name);

      try {
        const result = await container.initProject.execute({
          projectName: name,
          targetDirectory,
          templateId: options.template,
          force: Boolean(options.force),
          description: options.description,
        });

        container.logger.info('');
        container.logger.info(`  Template : ${result.templateId}`);
        container.logger.info(`  Location : ${result.targetDirectory}`);
        container.logger.info(`  Files    : ${result.writtenFiles.length}`);
        container.logger.info('');
        container.logger.info('Next steps:');
        container.logger.info(`  cd ${result.projectName}`);
        container.logger.info('  pnpm install');
        container.logger.info('  cat .ai/AI_CONTEXT.md');
        container.logger.info('');
      } catch (error) {
        reportError(error, container);
      }
    });

  const plugins = program
    .command('plugins')
    .description('Inspect loaded Aetheris plugins');

  plugins
    .command('list')
    .description('List built-in and locally discovered plugins')
    .action(() => {
      try {
        const items = container.listPlugins.execute();
        if (items.length === 0) {
          container.logger.info('No plugins loaded.');
          return;
        }

        container.logger.info('Loaded plugins:');
        container.logger.info('');
        for (const plugin of items) {
          const templates =
            plugin.templates.length > 0
              ? plugin.templates.join(', ')
              : '(none)';
          container.logger.info(
            `  ${plugin.id}@${plugin.version}  [${plugin.source}]  ${plugin.name}`,
          );
          container.logger.info(`    ${plugin.description}`);
          container.logger.info(`    templates: ${templates}`);
          container.logger.info('');
        }
      } catch (error) {
        reportError(error, container);
      }
    });

  const templates = program
    .command('templates')
    .description('Inspect available project templates');

  templates
    .command('list')
    .description('List package and plugin template packs')
    .action(async () => {
      try {
        const items = await container.listTemplates.execute();
        if (items.length === 0) {
          container.logger.info('No templates found.');
          return;
        }

        container.logger.info('Available templates:');
        container.logger.info('');
        for (const item of items) {
          container.logger.info(
            `  ${item.id}@${item.version}  [${item.source}]  ${item.name}`,
          );
          container.logger.info(`    ${item.description}`);
          container.logger.info('');
        }
      } catch (error) {
        reportError(error, container);
      }
    });

  return program;
}

function reportError(error: unknown, container: ApplicationContainer): void {
  if (error instanceof AetherisError) {
    container.logger.error(`Error [${error.code}]: ${error.message}`);
  } else {
    const message = error instanceof Error ? error.message : String(error);
    container.logger.error(`Error: ${message}`);
  }
  process.exitCode = 1;
}
