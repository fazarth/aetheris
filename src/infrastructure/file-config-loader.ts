import type { AetherisConfig } from '../domain/types.js';
import type { IConfigLoader, IFileSystem, ILogger } from '../application/ports.js';

const CONFIG_FILE = 'aetheris.config.json';

/**
 * Loads optional defaults from <cwd>/aetheris.config.json.
 * Missing file → empty config. Invalid JSON → warn + empty.
 */
export class FileConfigLoader implements IConfigLoader {
  constructor(
    private readonly fs: IFileSystem,
    private readonly cwd: string,
    private readonly logger: ILogger,
  ) {}

  async load(): Promise<AetherisConfig> {
    const path = this.fs.join(this.cwd, CONFIG_FILE);
    if (!(await this.fs.exists(path))) {
      return {};
    }

    try {
      const raw = await this.fs.readFile(path);
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      return {
        template:
          typeof parsed.template === 'string' ? parsed.template.trim() : undefined,
        directory:
          typeof parsed.directory === 'string'
            ? parsed.directory.trim()
            : undefined,
        description:
          typeof parsed.description === 'string'
            ? parsed.description
            : undefined,
      };
    } catch {
      this.logger.warn(
        `Ignoring invalid ${CONFIG_FILE} (expected JSON object with optional template/directory/description).`,
      );
      return {};
    }
  }
}
