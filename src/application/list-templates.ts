import type { TemplateSummary } from '../domain/types.js';
import type { ITemplateRepository } from './ports.js';

export class ListTemplates {
  constructor(private readonly templates: ITemplateRepository) {}

  execute(): Promise<readonly TemplateSummary[]> {
    return this.templates.listSummaries();
  }
}
