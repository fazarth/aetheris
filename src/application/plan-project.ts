import type { GenerateRequest } from '../domain/types.js';
import type {
  IFileSystem,
  ITemplateEngine,
  ITemplateRepository,
} from './ports.js';
import { ProjectPlanner } from './project-planner.js';

export type PlannedFileStatus = 'create' | 'change' | 'same';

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
  readonly summary: {
    readonly create: number;
    readonly change: number;
    readonly same: number;
  };
}

export interface PlanProjectDependencies {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly engine: ITemplateEngine;
}

/**
 * Content-aware plan: create / change / same (no write).
 */
export class PlanProject {
  private readonly planner: ProjectPlanner;

  constructor(private readonly deps: PlanProjectDependencies) {
    this.planner = new ProjectPlanner(deps);
  }

  async execute(
    request: Omit<GenerateRequest, 'dryRun' | 'quiet'>,
  ): Promise<PlanProjectResult> {
    const plan = await this.planner.plan(request);
    const files: PlannedFile[] = [];

    for (const file of plan.files) {
      const absolute = this.deps.fs.join(
        plan.targetDirectory,
        file.relativePath,
      );
      const exists = await this.deps.fs.exists(absolute);
      if (!exists) {
        files.push({ path: file.relativePath, status: 'create' });
        continue;
      }
      const current = await this.deps.fs.readFile(absolute);
      files.push({
        path: file.relativePath,
        status: current === file.content ? 'same' : 'change',
      });
    }

    const summary = {
      create: files.filter((f) => f.status === 'create').length,
      change: files.filter((f) => f.status === 'change').length,
      same: files.filter((f) => f.status === 'same').length,
    };

    return {
      projectName: plan.projectName,
      targetDirectory: plan.targetDirectory,
      templateId: plan.templateId,
      files,
      dryRun: true,
      summary,
    };
  }
}
