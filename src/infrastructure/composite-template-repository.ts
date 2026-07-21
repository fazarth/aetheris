import { TemplateNotFoundError } from '../domain/errors.js';
import type { TemplateManifest, TemplateSummary } from '../domain/types.js';
import type { ITemplateRepository } from '../application/ports.js';
import type { FileTemplateRepository } from './file-template-repository.js';

/**
 * Ordered multi-root template lookup.
 * First repository that owns a template id wins (package before plugins).
 */
export class CompositeTemplateRepository implements ITemplateRepository {
  constructor(private readonly repos: readonly FileTemplateRepository[]) {
    if (repos.length === 0) {
      throw new Error('CompositeTemplateRepository requires at least one root.');
    }
  }

  async getManifest(templateId: string): Promise<TemplateManifest> {
    const repo = await this.findOwner(templateId);
    return repo.getManifest(templateId);
  }

  async listFiles(templateId: string): Promise<readonly string[]> {
    const repo = await this.findOwner(templateId);
    return repo.listFiles(templateId);
  }

  async readTemplateFile(
    templateId: string,
    relativePath: string,
  ): Promise<string> {
    const repo = await this.findOwner(templateId);
    return repo.readTemplateFile(templateId, relativePath);
  }

  async listTemplateIds(): Promise<readonly string[]> {
    const seen = new Set<string>();
    const ids: string[] = [];
    for (const repo of this.repos) {
      for (const id of await repo.listTemplateIds()) {
        if (seen.has(id)) {
          continue;
        }
        seen.add(id);
        ids.push(id);
      }
    }
    return ids.sort((a, b) => a.localeCompare(b));
  }

  async listSummaries(): Promise<readonly TemplateSummary[]> {
    const seen = new Set<string>();
    const summaries: TemplateSummary[] = [];

    for (const repo of this.repos) {
      for (const summary of await repo.listSummaries()) {
        if (seen.has(summary.id)) {
          continue;
        }
        seen.add(summary.id);
        summaries.push(summary);
      }
    }

    return summaries.sort((a, b) => a.id.localeCompare(b.id));
  }

  private async findOwner(
    templateId: string,
  ): Promise<FileTemplateRepository> {
    for (const repo of this.repos) {
      const ids = await repo.listTemplateIds();
      if (ids.includes(templateId)) {
        return repo;
      }
    }
    throw new TemplateNotFoundError(templateId);
  }
}
