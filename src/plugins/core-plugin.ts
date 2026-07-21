import type { PluginDescriptor } from '../domain/plugin.js';
import { AETHERIS_VERSION } from '../version.js';

export function createCorePlugin(): PluginDescriptor {
  return {
    id: 'core',
    name: 'Aetheris Core',
    version: AETHERIS_VERSION,
    description:
      'Built-in core plugin. Ships package template packs: default-ts-app, ts-lib, ts-cli.',
    source: 'builtin',
    templates: ['default-ts-app', 'ts-lib', 'ts-cli'],
  };
}
