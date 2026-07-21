import { describe, expect, it } from 'vitest';
import { GetVersion } from '../src/application/get-version.js';

describe('GetVersion', () => {
  it('returns 0.1.0', () => {
    expect(new GetVersion().execute()).toBe('0.1.0');
  });
});
