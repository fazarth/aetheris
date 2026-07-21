export class AetherisError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = 'AetherisError';
    this.code = code;
  }
}

export class ValidationError extends AetherisError {
  constructor(message: string) {
    super('VALIDATION_ERROR', message);
    this.name = 'ValidationError';
  }
}

export class TargetExistsError extends AetherisError {
  constructor(targetPath: string) {
    super(
      'TARGET_EXISTS',
      `Target already exists and is not empty: ${targetPath}. Use --force to overwrite.`,
    );
    this.name = 'TargetExistsError';
  }
}

export class TemplateNotFoundError extends AetherisError {
  constructor(templateId: string) {
    super('TEMPLATE_NOT_FOUND', `Template not found: ${templateId}`);
    this.name = 'TemplateNotFoundError';
  }
}

export class PluginLoadError extends AetherisError {
  constructor(message: string) {
    super('PLUGIN_LOAD_ERROR', message);
    this.name = 'PluginLoadError';
  }
}

export class DuplicatePluginError extends AetherisError {
  constructor(pluginId: string) {
    super(
      'DUPLICATE_PLUGIN',
      `Plugin already registered: ${pluginId}`,
    );
    this.name = 'DuplicatePluginError';
  }
}
