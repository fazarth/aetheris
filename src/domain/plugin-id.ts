import { ValidationError } from './errors.js';

const PLUGIN_ID_PATTERN = /^[a-z0-9][a-z0-9._-]*$/;

export class PluginId {
  private constructor(readonly value: string) {}

  static create(raw: string): PluginId {
    const value = raw.trim();

    if (!value) {
      throw new ValidationError('Plugin id is required.');
    }

    if (value.includes('/') || value.includes('\\') || value.includes('..')) {
      throw new ValidationError('Plugin id must be a single safe segment.');
    }

    if (!PLUGIN_ID_PATTERN.test(value)) {
      throw new ValidationError(
        'Plugin id must be lowercase alphanumeric and may include ".", "_", or "-".',
      );
    }

    if (value.length > 64) {
      throw new ValidationError('Plugin id must be at most 64 characters.');
    }

    return new PluginId(value);
  }
}
