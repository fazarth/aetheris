import type { PluginDescriptor } from '../domain/plugin.js';
import type { IPluginRegistry } from './ports.js';

export interface PluginValidationItem {
  readonly id: string;
  readonly source: PluginDescriptor['source'];
  readonly version: string;
  readonly templates: readonly string[];
  readonly hooks: number;
  readonly integrity: 'sha256' | 'none';
  readonly rootPath?: string;
  readonly issues: readonly string[];
  readonly ok: boolean;
}

export interface PluginValidationReport {
  readonly plugins: readonly PluginValidationItem[];
  readonly ok: boolean;
}

/**
 * Validates already-loaded plugins (discovery already enforced layout/integrity).
 * Surfaces residual structural issues for operators.
 */
export class ValidatePlugins {
  constructor(private readonly registry: IPluginRegistry) {}

  execute(): PluginValidationReport {
    const plugins = this.registry.list().map((plugin) => {
      const issues: string[] = [];
      if (!plugin.id) {
        issues.push('missing id');
      }
      if (!plugin.version) {
        issues.push('missing version');
      }
      if (plugin.source === 'local' && !plugin.rootPath) {
        issues.push('local plugin missing rootPath');
      }
      for (const templateId of plugin.templates) {
        if (
          !templateId ||
          templateId.includes('..') ||
          templateId.includes('/') ||
          templateId.includes('\\')
        ) {
          issues.push(`unsafe template id: ${templateId}`);
        }
      }
      const hookCount =
        (plugin.hooks?.beforeGenerate?.length ?? 0) +
        (plugin.hooks?.afterGenerate?.length ?? 0);

      return {
        id: plugin.id,
        source: plugin.source,
        version: plugin.version,
        templates: plugin.templates,
        hooks: hookCount,
        integrity: plugin.integrity ? ('sha256' as const) : ('none' as const),
        rootPath: plugin.rootPath,
        issues,
        ok: issues.length === 0,
      };
    });

    return {
      plugins: plugins.sort((a, b) => a.id.localeCompare(b.id)),
      ok: plugins.every((p) => p.ok),
    };
  }
}
