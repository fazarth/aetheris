export type PluginSource = 'builtin' | 'local';

export interface PluginDescriptor {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly source: PluginSource;
  /** Template pack ids this plugin contributes. */
  readonly templates: readonly string[];
  /**
   * Absolute plugin directory for local plugins.
   * Template packs resolve under `<rootPath>/templates/<id>`.
   */
  readonly rootPath?: string;
}
