export interface GenerateRequest {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly force: boolean;
  readonly description?: string;
  /** When true, resolve and render plan without writing files. */
  readonly dryRun?: boolean;
  /** Suppress success log (used by plan/diff). */
  readonly quiet?: boolean;
}

export interface GenerateResult {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly writtenFiles: readonly string[];
  readonly dryRun: boolean;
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

/** User defaults from aetheris.config.json (cwd). */
export interface AetherisConfig {
  readonly template?: string;
  readonly directory?: string;
  readonly description?: string;
}
