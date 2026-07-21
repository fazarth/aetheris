import type { PluginDescriptor } from '../domain/plugin.js';
import { AETHERIS_VERSION, DEFAULT_TEMPLATE_ID } from '../version.js';

export function createCorePlugin(): PluginDescriptor {
  return {
    id: 'core',
    name: 'Aetheris Core',
    version: AETHERIS_VERSION,
    description:
      'Built-in core plugin. Provides the default-ts-app template pack.',
    source: 'builtin',
    templates: [DEFAULT_TEMPLATE_ID],
  };
}
