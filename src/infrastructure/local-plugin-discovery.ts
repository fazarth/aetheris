import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { PluginLoadError } from '../domain/errors.js';
import { PluginId } from '../domain/plugin-id.js';
import type {
  PluginDescriptor,
  PluginHookStep,
  PluginHooks,
  PluginIntegrity,
} from '../domain/plugin.js';
import type { IPluginDiscovery } from '../application/ports.js';

interface PluginManifestFile {
  id?: unknown;
  name?: unknown;
  version?: unknown;
  description?: unknown;
  templates?: unknown;
  hooks?: unknown;
  integrity?: unknown;
}

/**
 * Discovers plugins from a directory of subfolders, each with plugin.json.
 * Validates layout + optional sha256 integrity. Never executes plugin code.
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
      if (!entry.isDirectory() || entry.name.startsWith('.')) {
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
    await this.assertTemplateLayout(pluginRoot, templates, id);

    const hooks = this.parseHooks(parsed.hooks, manifestPath);
    const integrity = this.parseIntegrity(parsed.integrity, manifestPath);
    if (integrity) {
      await this.verifyIntegrity(pluginRoot, integrity, id);
    }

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
      hooks,
      integrity,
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

  private async assertTemplateLayout(
    pluginRoot: string,
    templates: readonly string[],
    pluginId: string,
  ): Promise<void> {
    for (const templateId of templates) {
      if (
        !templateId ||
        templateId.includes('..') ||
        templateId.includes('/') ||
        templateId.includes('\\')
      ) {
        throw new PluginLoadError(
          `Plugin "${pluginId}" has invalid template id "${templateId}".`,
        );
      }
      const manifest = path.join(
        pluginRoot,
        'templates',
        templateId,
        'template.json',
      );
      const ok = await fs
        .access(manifest)
        .then(() => true)
        .catch(() => false);
      if (!ok) {
        throw new PluginLoadError(
          `Plugin "${pluginId}" declares template "${templateId}" but missing templates/${templateId}/template.json.`,
        );
      }
    }
  }

  private parseHooks(
    value: unknown,
    manifestPath: string,
  ): PluginHooks | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }
    if (typeof value !== 'object' || Array.isArray(value)) {
      throw new PluginLoadError(
        `Plugin manifest "hooks" must be an object: ${manifestPath}`,
      );
    }
    const obj = value as Record<string, unknown>;
    const before = this.parseHookList(obj.beforeGenerate, 'beforeGenerate', manifestPath);
    const after = this.parseHookList(obj.afterGenerate, 'afterGenerate', manifestPath);
    if (!before && !after) {
      return undefined;
    }
    return {
      beforeGenerate: before,
      afterGenerate: after,
    };
  }

  private parseHookList(
    value: unknown,
    field: string,
    manifestPath: string,
  ): readonly PluginHookStep[] | undefined {
    if (value === undefined) {
      return undefined;
    }
    if (!Array.isArray(value)) {
      throw new PluginLoadError(
        `Plugin hooks.${field} must be an array: ${manifestPath}`,
      );
    }
    const steps: PluginHookStep[] = [];
    for (const item of value) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new PluginLoadError(
          `Plugin hooks.${field} entries must be objects: ${manifestPath}`,
        );
      }
      const step = item as Record<string, unknown>;
      if (step.action !== 'log') {
        throw new PluginLoadError(
          `Plugin hooks only allow action "log" (got ${String(step.action)}): ${manifestPath}`,
        );
      }
      if (typeof step.message !== 'string' || !step.message.trim()) {
        throw new PluginLoadError(
          `Plugin hook "log" requires non-empty message: ${manifestPath}`,
        );
      }
      steps.push({ action: 'log', message: step.message });
    }
    return steps;
  }

  private parseIntegrity(
    value: unknown,
    manifestPath: string,
  ): PluginIntegrity | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }
    if (typeof value !== 'object' || Array.isArray(value)) {
      throw new PluginLoadError(
        `Plugin manifest "integrity" must be an object: ${manifestPath}`,
      );
    }
    const obj = value as Record<string, unknown>;
    if (obj.algorithm !== 'sha256') {
      throw new PluginLoadError(
        `Plugin integrity.algorithm must be "sha256": ${manifestPath}`,
      );
    }
    if (!obj.files || typeof obj.files !== 'object' || Array.isArray(obj.files)) {
      throw new PluginLoadError(
        `Plugin integrity.files must be an object map: ${manifestPath}`,
      );
    }
    const files: Record<string, string> = {};
    for (const [rel, hash] of Object.entries(
      obj.files as Record<string, unknown>,
    )) {
      if (typeof hash !== 'string' || !/^[a-fA-F0-9]{64}$/.test(hash)) {
        throw new PluginLoadError(
          `Plugin integrity hash for "${rel}" must be 64-char hex sha256: ${manifestPath}`,
        );
      }
      if (
        !rel ||
        rel.includes('..') ||
        path.isAbsolute(rel) ||
        rel.startsWith('/') ||
        rel.startsWith('\\')
      ) {
        throw new PluginLoadError(
          `Plugin integrity path is unsafe: ${rel}`,
        );
      }
      const normalized = rel.replace(/\\/g, '/');
      if (normalized === 'plugin.json') {
        throw new PluginLoadError(
          `Plugin integrity must not include plugin.json (self-referential). Hash content files only: ${manifestPath}`,
        );
      }
      files[normalized] = hash.toLowerCase();
    }
    return { algorithm: 'sha256', files };
  }

  private async verifyIntegrity(
    pluginRoot: string,
    integrity: PluginIntegrity,
    pluginId: string,
  ): Promise<void> {
    for (const [rel, expected] of Object.entries(integrity.files)) {
      const absolute = path.join(pluginRoot, ...rel.split('/'));
      const normalizedRoot = path.resolve(pluginRoot);
      const normalizedFile = path.resolve(absolute);
      if (
        normalizedFile !== normalizedRoot &&
        !normalizedFile.startsWith(normalizedRoot + path.sep)
      ) {
        throw new PluginLoadError(
          `Plugin "${pluginId}" integrity path escapes plugin root: ${rel}`,
        );
      }
      let data: Buffer;
      try {
        data = await fs.readFile(absolute);
      } catch {
        throw new PluginLoadError(
          `Plugin "${pluginId}" integrity missing file: ${rel}`,
        );
      }
      const actual = createHash('sha256').update(data).digest('hex');
      if (actual !== expected) {
        throw new PluginLoadError(
          `Plugin "${pluginId}" integrity mismatch for ${rel} (expected ${expected}, got ${actual}).`,
        );
      }
    }
  }
}
