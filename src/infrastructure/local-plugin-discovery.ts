import { promises as fs } from 'node:fs';
import path from 'node:path';
import { PluginLoadError } from '../domain/errors.js';
import { PluginId } from '../domain/plugin-id.js';
import type { PluginDescriptor } from '../domain/plugin.js';
import type { IPluginDiscovery } from '../application/ports.js';

interface PluginManifestFile {
  id?: unknown;
  name?: unknown;
  version?: unknown;
  description?: unknown;
  templates?: unknown;
}

/**
 * Discovers plugins from a directory of subfolders, each with plugin.json.
 *
 * Layout:
 *   <root>/<plugin-folder>/plugin.json
 *   <root>/<plugin-folder>/templates/<template-id>/template.json
 */
export class LocalPluginDiscovery implements IPluginDiscovery {
  constructor(private readonly root: string) {}

  async discover(): Promise<readonly PluginDescriptor[]> {
    const root = this.root;
    const exists = await fs
      .access(root)
      .then(() => true)
      .catch(() => false);

    if (!exists) {
      return [];
    }

    const stat = await fs.stat(root);
    if (!stat.isDirectory()) {
      throw new PluginLoadError(`Plugins path is not a directory: ${root}`);
    }

    const entries = await fs.readdir(root, { withFileTypes: true });
    const plugins: PluginDescriptor[] = [];

    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue;
      }
      if (entry.name.startsWith('.')) {
        continue;
      }

      const pluginRoot = path.join(root, entry.name);
      const manifestPath = path.join(pluginRoot, 'plugin.json');
      const hasManifest = await fs
        .access(manifestPath)
        .then(() => true)
        .catch(() => false);
      if (!hasManifest) {
        continue;
      }

      plugins.push(await this.readManifest(manifestPath, pluginRoot));
    }

    return plugins;
  }

  private async readManifest(
    manifestPath: string,
    pluginRoot: string,
  ): Promise<PluginDescriptor> {
    let raw: string;
    try {
      raw = await fs.readFile(manifestPath, 'utf8');
    } catch {
      throw new PluginLoadError(`Unable to read plugin manifest: ${manifestPath}`);
    }

    let parsed: PluginManifestFile;
    try {
      parsed = JSON.parse(raw) as PluginManifestFile;
    } catch {
      throw new PluginLoadError(`Invalid JSON in plugin manifest: ${manifestPath}`);
    }

    if (
      typeof parsed.id !== 'string' ||
      typeof parsed.name !== 'string' ||
      typeof parsed.version !== 'string'
    ) {
      throw new PluginLoadError(
        `Plugin manifest missing id/name/version: ${manifestPath}`,
      );
    }

    const id = PluginId.create(parsed.id).value;
    const templates = this.parseTemplates(parsed.templates, manifestPath);
    const description =
      typeof parsed.description === 'string' && parsed.description.trim()
        ? parsed.description.trim()
        : `Local plugin ${id}`;

    return {
      id,
      name: parsed.name.trim(),
      version: parsed.version.trim(),
      description,
      source: 'local',
      templates,
      rootPath: pluginRoot,
    };
  }

  private parseTemplates(
    value: unknown,
    manifestPath: string,
  ): readonly string[] {
    if (value === undefined) {
      return [];
    }
    if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
      throw new PluginLoadError(
        `Plugin manifest "templates" must be a string array: ${manifestPath}`,
      );
    }
    return value.map((item) => item.trim()).filter(Boolean);
  }
}
