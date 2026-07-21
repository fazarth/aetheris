import Handlebars from 'handlebars';
import type { ITemplateEngine } from '../application/ports.js';

export class HandlebarsTemplateEngine implements ITemplateEngine {
  render(source: string, variables: Record<string, unknown>): string {
    const template = Handlebars.compile(source, {
      noEscape: true,
      strict: false,
    });
    return template(variables);
  }
}
