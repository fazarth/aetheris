import type { PluginDescriptor } from '../domain/plugin.js';
import type { IPluginRegistry } from './ports.js';

export class ListPlugins {
  constructor(private readonly registry: IPluginRegistry) {}

  execute(): readonly PluginDescriptor[] {
    return [...this.registry.list()].sort((a, b) => a.id.localeCompare(b.id));
  }
}
