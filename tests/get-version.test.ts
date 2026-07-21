import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GetVersion } from '../src/application/get-version.js';

describe('GetVersion', () => {
  it('returns package.json version (single source of truth)', () => {
    const pkgPath = path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      '..',
      'package.json',
    );
    const expected = (
      JSON.parse(readFileSync(pkgPath, 'utf8')) as { version: string }
    ).version;
    expect(new GetVersion().execute()).toBe(expected);
  });
});
