export type PluginSource = 'builtin' | 'local';

/** Allowlisted declarative hook actions only — never arbitrary code. */
export type PluginHookAction = 'log';

export interface PluginHookStep {
  readonly action: PluginHookAction;
  readonly message: string;
}

export interface PluginHooks {
  readonly beforeGenerate?: readonly PluginHookStep[];
  readonly afterGenerate?: readonly PluginHookStep[];
}

export interface PluginIntegrity {
  readonly algorithm: 'sha256';
  readonly files: Readonly<Record<string, string>>;
}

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
  readonly hooks?: PluginHooks;
  readonly integrity?: PluginIntegrity;
}
