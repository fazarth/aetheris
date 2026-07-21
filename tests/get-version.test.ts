import { describe, expect, it } from 'vitest';
import { GetVersion } from '../src/application/get-version.js';

describe('GetVersion', () => {
  it('returns package version', () => {
    expect(new GetVersion().execute()).toBe('0.3.1');
  });
});
