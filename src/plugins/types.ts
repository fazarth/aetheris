/**
 * Plugin surface for M2+.
 * Runtime registration uses PluginDescriptor + IPluginRegistry.
 * Future: command providers and generate hooks without changing core use cases.
 */
export type { PluginDescriptor, PluginSource } from '../domain/plugin.js';
export { createCorePlugin } from './core-plugin.js';

export interface GenerateHookContext {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
}

export interface AetherisPluginModule {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  beforeGenerate?(ctx: GenerateHookContext): Promise<void> | void;
  afterGenerate?(ctx: GenerateHookContext): Promise<void> | void;
}
