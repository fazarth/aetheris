import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { PluginLoadError } from '../domain/errors.js';
import type { IFileSystem } from './ports.js';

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
 * Walk a local plugin directory and produce sha256 integrity map
 * (paths relative to plugin root, posix separators).
 * Does not execute plugin code.
 */
export class HashPluginIntegrity {
  constructor(private readonly fsPort: IFileSystem) {}

  async execute(pluginRootRaw: string): Promise<HashPluginResult> {
    const pluginRoot = this.fsPort.resolve(pluginRootRaw);
    const manifest = this.fsPort.join(pluginRoot, 'plugin.json');
    if (!(await this.fsPort.exists(manifest))) {
      throw new PluginLoadError(
        `Not a plugin directory (missing plugin.json): ${pluginRoot}`,
      );
    }

    const files: Record<string, string> = {};
    await this.walk(pluginRoot, pluginRoot, files);

    // Stable key order
    const ordered: Record<string, string> = {};
    for (const key of Object.keys(files).sort((a, b) => a.localeCompare(b))) {
      ordered[key] = files[key]!;
    }

    return {
      pluginRoot,
      integrity: { algorithm: 'sha256', files: ordered },
      fileCount: Object.keys(ordered).length,
    };
  }

  private async walk(
    root: string,
    current: string,
    out: Record<string, string>,
  ): Promise<void> {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git') {
        continue;
      }
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await this.walk(root, absolute, out);
        continue;
      }
      if (!entry.isFile()) {
        continue;
      }
      const rel = path.relative(root, absolute).split(path.sep).join('/');
      if (rel.includes('..')) {
        throw new PluginLoadError(`Unsafe path while hashing: ${rel}`);
      }
      const data = await fs.readFile(absolute);
      out[rel] = createHash('sha256').update(data).digest('hex');
    }
  }
}
