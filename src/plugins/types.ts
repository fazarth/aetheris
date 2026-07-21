/**
 * Plugin seam (M2).
 * Built-in registration will load template packs and optional commands.
 * Do not implement discovery until M2 without updating Roadmap + ADR.
 */
export interface AetherisPlugin {
  readonly id: string;
  readonly name: string;
  readonly version: string;
}

export const builtInPlugins: readonly AetherisPlugin[] = [
  {
    id: 'core',
    name: 'Aetheris Core',
    version: '0.1.0',
  },
];
