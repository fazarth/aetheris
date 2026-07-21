import { DuplicatePluginError } from '../domain/errors.js';
import type { PluginDescriptor } from '../domain/plugin.js';
import type { IPluginRegistry } from '../application/ports.js';

export class InMemoryPluginRegistry implements IPluginRegistry {
  private readonly plugins = new Map<string, PluginDescriptor>();

  register(plugin: PluginDescriptor): void {
    if (this.plugins.has(plugin.id)) {
      throw new DuplicatePluginError(plugin.id);
    }
    this.plugins.set(plugin.id, plugin);
  }

  list(): readonly PluginDescriptor[] {
    return [...this.plugins.values()];
  }

  get(id: string): PluginDescriptor | undefined {
    return this.plugins.get(id);
  }
}
