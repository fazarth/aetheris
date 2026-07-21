import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TemplateNotFoundError } from '../domain/errors.js';
import type { TemplateManifest } from '../domain/types.js';
import type { ITemplateRepository } from '../application/ports.js';

const MANIFEST_FILE = 'template.json';

export class FileTemplateRepository implements ITemplateRepository {
  constructor(private readonly templatesRoot: string) {}

  static defaultRoot(): string {
    const here = path.dirname(fileURLToPath(import.meta.url));
    // dist/infrastructure -> repo root templates/
    return path.resolve(here, '..', '..', 'templates');
  }

  private templateDir(templateId: string): string {
    return path.join(this.templatesRoot, templateId);
  }

  async getManifest(templateId: string): Promise<TemplateManifest> {
    const manifestPath = path.join(this.templateDir(templateId), MANIFEST_FILE);
    try {
      const raw = await fs.readFile(manifestPath, 'utf8');
      const parsed = JSON.parse(raw) as TemplateManifest;
      if (!parsed.id || !parsed.name || !parsed.engine) {
        throw new TemplateNotFoundError(templateId);
      }
      return parsed;
    } catch (error) {
      if (error instanceof TemplateNotFoundError) {
        throw error;
      }
      throw new TemplateNotFoundError(templateId);
    }
  }

  async listFiles(templateId: string): Promise<readonly string[]> {
    const root = this.templateDir(templateId);
    const exists = await fs
      .access(root)
      .then(() => true)
      .catch(() => false);
    if (!exists) {
      throw new TemplateNotFoundError(templateId);
    }

    const files: string[] = [];
    await this.walk(root, root, files);
    return files
      .filter((relative) => relative !== MANIFEST_FILE)
      .sort((a, b) => a.localeCompare(b));
  }

  async readTemplateFile(
    templateId: string,
    relativePath: string,
  ): Promise<string> {
    const normalized = relativePath.replace(/\\/g, '/');
    if (
      normalized.includes('..') ||
      path.isAbsolute(relativePath) ||
      normalized.startsWith('/')
    ) {
      throw new TemplateNotFoundError(templateId);
    }

    const absolute = path.join(this.templateDir(templateId), relativePath);
    return fs.readFile(absolute, 'utf8');
  }

  private async walk(
    root: string,
    current: string,
    files: string[],
  ): Promise<void> {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await this.walk(root, absolute, files);
        continue;
      }
      if (entry.isFile()) {
        files.push(path.relative(root, absolute).split(path.sep).join('/'));
      }
    }
  }
}
