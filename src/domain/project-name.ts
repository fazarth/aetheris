import { ValidationError } from './errors.js';

const PROJECT_NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export class ProjectName {
  private constructor(readonly value: string) {}

  static create(raw: string): ProjectName {
    const value = raw.trim();

    if (!value) {
      throw new ValidationError('Project name is required.');
    }

    if (value === '.' || value === '..') {
      throw new ValidationError('Project name cannot be "." or "..".');
    }

    if (value.includes('/') || value.includes('\\') || value.includes('\0')) {
      throw new ValidationError(
        'Project name must be a single path segment (no slashes or null bytes).',
      );
    }

    if (!PROJECT_NAME_PATTERN.test(value)) {
      throw new ValidationError(
        'Project name must start with an alphanumeric character and contain only letters, numbers, ".", "_", or "-".',
      );
    }

    if (value.length > 128) {
      throw new ValidationError('Project name must be at most 128 characters.');
    }

    return new ProjectName(value);
  }
}
