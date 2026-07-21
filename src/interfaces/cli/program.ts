import { Command } from 'commander';
import path from 'node:path';
import { AetherisError } from '../../domain/errors.js';
import {
  promptIfNeeded,
  type ApplicationContainer,
} from '../../composition/container.js';
import { DEFAULT_TEMPLATE_ID } from '../../version.js';

export function buildProgram(container: ApplicationContainer): Command {
  const program = new Command();
  const cfg = container.config;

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
    .option(
      '-t, --template <id>',
      'template id',
      cfg.template ?? DEFAULT_TEMPLATE_ID,
    )
    .option(
      '-d, --directory <path>',
      'parent directory (default: cwd or config)',
      cfg.directory,
    )
    .option(
      '--description <text>',
      'project description',
      cfg.description,
    )
    .option('-f, --force', 'allow non-empty target directory', false)
    .option('--dry-run', 'preview files without writing', false)
    .option('-y, --yes', 'skip interactive prompts', false)
    .action(async (name: string, options: {
      template: string;
      directory?: string;
      description?: string;
      force?: boolean;
      dryRun?: boolean;
      yes?: boolean;
    }) => {
      const parent = options.directory
        ? container.fs.resolve(options.directory)
        : container.fs.resolve(process.cwd());
      const targetDirectory = path.join(parent, name);
      const dryRun = Boolean(options.dryRun);

      try {
        let description = options.description;
        if (!options.yes && !dryRun) {
          description = await promptIfNeeded(
            'Description (optional, Enter to skip): ',
            description,
          );
        }

        const result = await container.initProject.execute({
          projectName: name,
          targetDirectory,
          templateId: options.template,
          force: Boolean(options.force),
          description,
          dryRun,
        });

        container.logger.info('');
        container.logger.info(`  Template : ${result.templateId}`);
        container.logger.info(`  Location : ${result.targetDirectory}`);
        container.logger.info(
          `  Files    : ${result.writtenFiles.length}${result.dryRun ? ' (dry-run)' : ''}`,
        );
        if (result.dryRun) {
          container.logger.info('');
          container.logger.info('Would write:');
          for (const file of result.writtenFiles) {
            container.logger.info(`  - ${file}`);
          }
        }
        container.logger.info('');
        if (!result.dryRun) {
          container.logger.info('Next steps:');
          container.logger.info(`  cd ${result.projectName}`);
          container.logger.info('  pnpm install');
          container.logger.info('  cat .ai/AI_CONTEXT.md');
          container.logger.info('');
        }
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
          const hooks =
            (plugin.hooks?.beforeGenerate?.length ?? 0) +
              (plugin.hooks?.afterGenerate?.length ?? 0) >
            0
              ? 'yes'
              : 'no';
          const integrity = plugin.integrity ? 'sha256' : 'none';
          container.logger.info(
            `  ${plugin.id}@${plugin.version}  [${plugin.source}]  ${plugin.name}`,
          );
          container.logger.info(`    ${plugin.description}`);
          container.logger.info(`    templates: ${templates}`);
          container.logger.info(`    hooks: ${hooks}  integrity: ${integrity}`);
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
