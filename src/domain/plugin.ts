export type PluginSource = 'builtin' | 'local';

export interface PluginDescriptor {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly source: PluginSource;
  /** Template pack ids this plugin contributes (informational in M2). */
  readonly templates: readonly string[];
}
