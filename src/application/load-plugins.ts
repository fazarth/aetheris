import type { PluginDescriptor } from '../domain/plugin.js';
import type { ILogger, IPluginDiscovery, IPluginRegistry } from './ports.js';

export interface LoadPluginsDependencies {
  readonly registry: IPluginRegistry;
  readonly discoveries: readonly IPluginDiscovery[];
  readonly logger: ILogger;
  readonly builtIns: readonly PluginDescriptor[];
}

/**
 * Registers built-in plugins first, then local discoveries.
 * Duplicate ids from local sources are skipped with a warning (built-ins win).
 */
export class LoadPlugins {
  constructor(private readonly deps: LoadPluginsDependencies) {}

  async execute(): Promise<readonly PluginDescriptor[]> {
    for (const plugin of this.deps.builtIns) {
      this.deps.registry.register(plugin);
    }

    for (const discovery of this.deps.discoveries) {
      const found = await discovery.discover();
      for (const plugin of found) {
        if (this.deps.registry.get(plugin.id)) {
          this.deps.logger.warn(
            `Skipping plugin "${plugin.id}" — id already registered.`,
          );
          continue;
        }
        this.deps.registry.register(plugin);
      }
    }

    return this.deps.registry.list();
  }
}
