import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const DEFAULT_TEMPLATE_ID = 'default-ts-app';

/**
 * Single source of truth: package.json "version".
 * Resolved relative to compiled dist/version.js (or src during tests via same layout).
 */
export function getAetherisVersion(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.join(here, '..', 'package.json'), // dist/version.js → package root
    path.join(here, '..', '..', 'package.json'), // safety if nested
  ];

  for (const candidate of candidates) {
    try {
      const raw = readFileSync(candidate, 'utf8');
      const parsed = JSON.parse(raw) as { version?: string };
      if (typeof parsed.version === 'string' && parsed.version.trim()) {
        return parsed.version.trim();
      }
    } catch {
      // try next
    }
  }

  throw new Error(
    'Unable to read Aetheris version from package.json (build/layout broken).',
  );
}

/** @deprecated Prefer getAetherisVersion() — kept as lazy alias for call sites. */
export const AETHERIS_VERSION: string = getAetherisVersion();
