/**
 * Plugin surface.
 * Runtime registration uses PluginDescriptor + IPluginRegistry.
 * Hooks are declarative allowlisted steps only — never dynamic JS modules.
 */
export type {
  PluginDescriptor,
  PluginSource,
  PluginHooks,
  PluginHookStep,
  PluginHookAction,
  PluginIntegrity,
} from '../domain/plugin.js';
export { createCorePlugin } from './core-plugin.js';

export interface GenerateHookContext {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly dryRun: boolean;
}
