import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { PluginLoadError } from '../domain/errors.js';
import type { ITreeHasher } from '../application/ports.js';

/**
 * Recursive sha256 of files under a root. Never executes file contents.
 */
export class NodeTreeHasher implements ITreeHasher {
  async hashTree(
    root: string,
    excludeRelative: readonly string[] = [],
  ): Promise<Readonly<Record<string, string>>> {
    const exclude = new Set(
      excludeRelative.map((p) => p.replace(/\\/g, '/').replace(/^\.\//, '')),
    );
    const out: Record<string, string> = {};
    await this.walk(root, root, out, exclude);

    const ordered: Record<string, string> = {};
    for (const key of Object.keys(out).sort((a, b) => a.localeCompare(b))) {
      ordered[key] = out[key]!;
    }
    return ordered;
  }

  private async walk(
    root: string,
    current: string,
    out: Record<string, string>,
    exclude: ReadonlySet<string>,
  ): Promise<void> {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git') {
        continue;
      }
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await this.walk(root, absolute, out, exclude);
        continue;
      }
      if (!entry.isFile()) {
        continue;
      }
      const rel = path.relative(root, absolute).split(path.sep).join('/');
      if (rel.includes('..')) {
        throw new PluginLoadError(`Unsafe path while hashing: ${rel}`);
      }
      if (exclude.has(rel)) {
        continue;
      }
      const data = await fs.readFile(absolute);
      out[rel] = createHash('sha256').update(data).digest('hex');
    }
  }
}
