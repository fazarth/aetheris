import { describe, expect, it } from 'vitest';
import { ProjectName } from '../src/domain/project-name.js';
import { ValidationError } from '../src/domain/errors.js';

describe('ProjectName', () => {
  it('accepts simple names', () => {
    expect(ProjectName.create('inventory-api').value).toBe('inventory-api');
    expect(ProjectName.create('MyApp').value).toBe('MyApp');
    expect(ProjectName.create('app_1').value).toBe('app_1');
  });

  it('trims whitespace', () => {
    expect(ProjectName.create('  demo  ').value).toBe('demo');
  });

  it('rejects empty names', () => {
    expect(() => ProjectName.create('')).toThrow(ValidationError);
    expect(() => ProjectName.create('   ')).toThrow(ValidationError);
  });

  it('rejects path segments and traversal', () => {
    expect(() => ProjectName.create('..')).toThrow(ValidationError);
    expect(() => ProjectName.create('.')).toThrow(ValidationError);
    expect(() => ProjectName.create('foo/bar')).toThrow(ValidationError);
    expect(() => ProjectName.create('foo\\bar')).toThrow(ValidationError);
  });

  it('rejects invalid characters', () => {
    expect(() => ProjectName.create('-leading')).toThrow(ValidationError);
    expect(() => ProjectName.create('has space')).toThrow(ValidationError);
  });
});
