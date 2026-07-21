import type { GenerateRequest } from '../domain/types.js';
import type { IFileSystem } from './ports.js';
import { InitProject, type InitProjectDependencies } from './init-project.js';

export type PlannedFileStatus = 'create' | 'overwrite' | 'unchanged-path';

export interface PlannedFile {
  readonly path: string;
  readonly status: PlannedFileStatus;
}

export interface PlanProjectResult {
  readonly projectName: string;
  readonly targetDirectory: string;
  readonly templateId: string;
  readonly files: readonly PlannedFile[];
  readonly dryRun: true;
}

/**
 * Dry-run with per-file create/overwrite classification for --diff.
 */
export class PlanProject {
  private readonly init: InitProject;

  constructor(
    private readonly deps: InitProjectDependencies & { fs: IFileSystem },
  ) {
    this.init = new InitProject(deps);
  }

  async execute(request: Omit<GenerateRequest, 'dryRun'>): Promise<PlanProjectResult> {
    const result = await this.init.execute({ ...request, dryRun: true, quiet: true });
    const files: PlannedFile[] = [];

    for (const rel of result.writtenFiles) {
      const absolute = this.deps.fs.join(result.targetDirectory, rel);
      const exists = await this.deps.fs.exists(absolute);
      files.push({
        path: rel,
        status: exists ? 'overwrite' : 'create',
      });
    }

    return {
      projectName: result.projectName,
      targetDirectory: result.targetDirectory,
      templateId: result.templateId,
      files,
      dryRun: true,
    };
  }
}
