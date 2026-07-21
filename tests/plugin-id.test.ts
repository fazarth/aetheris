import { describe, expect, it } from 'vitest';
import { PluginId } from '../src/domain/plugin-id.js';
import { ValidationError } from '../src/domain/errors.js';

describe('PluginId', () => {
  it('accepts safe ids', () => {
    expect(PluginId.create('core').value).toBe('core');
    expect(PluginId.create('my-plugin_1').value).toBe('my-plugin_1');
  });

  it('rejects invalid ids', () => {
    expect(() => PluginId.create('')).toThrow(ValidationError);
    expect(() => PluginId.create('HasCaps')).toThrow(ValidationError);
    expect(() => PluginId.create('../evil')).toThrow(ValidationError);
    expect(() => PluginId.create('a/b')).toThrow(ValidationError);
  });
});
