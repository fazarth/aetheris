import type { PluginDescriptor, PluginHookStep } from '../domain/plugin.js';
import type {
  AetherisConfig,
  GenerateResult,
  TemplateManifest,
  TemplateSummary,
} from '../domain/types.js';

export interface IFileSystem {
  exists(path: string): Promise<boolean>;
  isDirectory(path: string): Promise<boolean>;
  isEmptyDirectory(path: string): Promise<boolean>;
  ensureDir(path: string): Promise<void>;
  writeFile(path: string, content: string): Promise<void>;
  readFile(path: string): Promise<string>;
  join(...parts: string[]): string;
  resolve(...parts: string[]): string;
  dirname(path: string): string;
  relative(from: string, to: string): string;
}

/**
 * Content-addressed file map under a root (posix relative keys → sha256 hex).
 * Infrastructure-only implementation (crypto/fs).
 */
export interface ITreeHasher {
  /**
   * @param root absolute directory
   * @param excludeRelative paths (posix) to omit, e.g. plugin.json
   */
  hashTree(
    root: string,
    excludeRelative?: readonly string[],
  ): Promise<Readonly<Record<string, string>>>;
}

export interface ITemplateEngine {
  render(source: string, variables: Record<string, unknown>): string;
}

export interface ITemplateRepository {
  getManifest(templateId: string): Promise<TemplateManifest>;
  listFiles(templateId: string): Promise<readonly string[]>;
  readTemplateFile(templateId: string, relativePath: string): Promise<string>;
  listTemplateIds(): Promise<readonly string[]>;
  listSummaries(): Promise<readonly TemplateSummary[]>;
}

export interface ILogger {
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
  success(message: string): void;
}

export interface IPluginRegistry {
  register(plugin: PluginDescriptor): void;
  list(): readonly PluginDescriptor[];
  get(id: string): PluginDescriptor | undefined;
}

export interface IPluginDiscovery {
  discover(): Promise<readonly PluginDescriptor[]>;
}

export interface IConfigLoader {
  load(): Promise<AetherisConfig>;
}

export type HookPhase = 'beforeGenerate' | 'afterGenerate';

export interface HookRunContext {
  readonly phase: HookPhase;
  readonly projectName: string;
  readonly templateId: string;
  readonly targetDirectory: string;
  readonly dryRun: boolean;
  readonly variables: Record<string, unknown>;
}

export interface IHookRunner {
  runForTemplate(
    templateId: string,
    phase: HookPhase,
    ctx: Omit<HookRunContext, 'phase'>,
  ): Promise<void>;
}

export type { GenerateResult, TemplateSummary, AetherisConfig, PluginHookStep };
