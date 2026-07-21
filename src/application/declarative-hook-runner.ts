import type { PluginDescriptor } from '../domain/plugin.js';
import type {
  HookPhase,
  HookRunContext,
  IHookRunner,
  ILogger,
  IPluginRegistry,
  ITemplateEngine,
} from '../application/ports.js';

/**
 * Runs declarative allowlisted hooks for plugins that own the template id.
 * Built-in package templates are owned by plugins that list them (e.g. core).
 */
export class DeclarativeHookRunner implements IHookRunner {
  constructor(
    private readonly registry: IPluginRegistry,
    private readonly engine: ITemplateEngine,
    private readonly logger: ILogger,
  ) {}

  async runForTemplate(
    templateId: string,
    phase: HookPhase,
    ctx: Omit<HookRunContext, 'phase'>,
  ): Promise<void> {
    const owners = this.registry
      .list()
      .filter((plugin) => plugin.templates.includes(templateId));

    for (const plugin of owners) {
      await this.runPluginPhase(plugin, phase, { ...ctx, phase });
    }
  }

  private async runPluginPhase(
    plugin: PluginDescriptor,
    phase: HookPhase,
    ctx: HookRunContext,
  ): Promise<void> {
    const steps =
      phase === 'beforeGenerate'
        ? plugin.hooks?.beforeGenerate
        : plugin.hooks?.afterGenerate;
    if (!steps?.length) {
      return;
    }

    for (const step of steps) {
      if (step.action !== 'log') {
        // Defense in depth — discovery should already reject unknown actions.
        this.logger.warn(
          `Skipping unsupported hook action "${step.action}" from plugin ${plugin.id}.`,
        );
        continue;
      }
      const message = this.engine.render(step.message, {
        ...ctx.variables,
        projectName: ctx.projectName,
        templateId: ctx.templateId,
        targetDirectory: ctx.targetDirectory,
        dryRun: ctx.dryRun,
        pluginId: plugin.id,
        phase: ctx.phase,
      });
      const prefix = ctx.dryRun ? '[dry-run hook]' : '[hook]';
      this.logger.info(`${prefix} ${plugin.id}: ${message}`);
    }
  }
}
