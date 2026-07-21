import { PluginLoadError } from '../domain/errors.js';
import type { IFileSystem, ITreeHasher } from './ports.js';

/** Integrity maps must not include plugin.json (self-referential). */
export const INTEGRITY_EXCLUDED_FILES = ['plugin.json'] as const;

export interface IntegrityMap {
  readonly algorithm: 'sha256';
  readonly files: Readonly<Record<string, string>>;
}

export interface HashPluginResult {
  readonly pluginRoot: string;
  readonly integrity: IntegrityMap;
  readonly fileCount: number;
}

/**
 * Produce sha256 integrity map for a local plugin directory.
 * Application-layer only: depends on ports (no Node imports).
 */
export class HashPluginIntegrity {
  constructor(
    private readonly fs: IFileSystem,
    private readonly hasher: ITreeHasher,
  ) {}

  async execute(pluginRootRaw: string): Promise<HashPluginResult> {
    const pluginRoot = this.fs.resolve(pluginRootRaw);
    const manifest = this.fs.join(pluginRoot, 'plugin.json');
    if (!(await this.fs.exists(manifest))) {
      throw new PluginLoadError(
        `Not a plugin directory (missing plugin.json): ${pluginRoot}`,
      );
    }

    const files = await this.hasher.hashTree(
      pluginRoot,
      INTEGRITY_EXCLUDED_FILES,
    );

    return {
      pluginRoot,
      integrity: { algorithm: 'sha256', files },
      fileCount: Object.keys(files).length,
    };
  }
}
