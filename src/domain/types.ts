export interface GenerateRequest {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly force: boolean;
  readonly description?: string;
}

export interface GenerateResult {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly writtenFiles: readonly string[];
}

export interface TemplateManifest {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly engine: 'handlebars';
}

export interface TemplateSummary {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly source: string;
}
