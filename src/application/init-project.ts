import type { GenerateRequest, GenerateResult } from '../domain/types.js';
import type {
  IFileSystem,
  IHookRunner,
  ILogger,
  ITemplateEngine,
  ITemplateRepository,
} from './ports.js';
import { ProjectPlanner } from './project-planner.js';

export interface InitProjectDependencies {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly engine: ITemplateEngine;
  readonly logger: ILogger;
  readonly hooks?: IHookRunner;
}

export class InitProject {
  private readonly planner: ProjectPlanner;

  constructor(private readonly deps: InitProjectDependencies) {
    this.planner = new ProjectPlanner({
      fs: deps.fs,
      templates: deps.templates,
      engine: deps.engine,
    });
  }

  async execute(request: GenerateRequest): Promise<GenerateResult> {
    const dryRun = Boolean(request.dryRun);
    const plan = await this.planner.plan(request, {
      assertWritable: !dryRun,
    });

    const hookCtx = {
      projectName: plan.projectName,
      templateId: plan.templateId,
      targetDirectory: plan.targetDirectory,
      dryRun,
      variables: plan.variables,
    };

    if (this.deps.hooks) {
      await this.deps.hooks.runForTemplate(
        plan.templateId,
        'beforeGenerate',
        hookCtx,
      );
    }

    if (!dryRun) {
      await this.deps.fs.ensureDir(plan.targetDirectory);
    }

    const writtenFiles: string[] = [];
    for (const file of plan.files) {
      if (!dryRun) {
        const absolutePath = this.deps.fs.join(
          plan.targetDirectory,
          file.relativePath,
        );
        await this.deps.fs.ensureDir(this.deps.fs.dirname(absolutePath));
        await this.deps.fs.writeFile(absolutePath, file.content);
      }
      writtenFiles.push(file.relativePath);
    }

    if (this.deps.hooks) {
      await this.deps.hooks.runForTemplate(plan.templateId, 'afterGenerate', {
        ...hookCtx,
        variables: {
          ...plan.variables,
          writtenFiles,
        },
      });
    }

    if (dryRun) {
      if (!request.quiet) {
        this.deps.logger.success(
          `Dry run: would create ${plan.projectName} (${writtenFiles.length} files) from template ${plan.templateId}`,
        );
      }
    } else {
      this.deps.logger.success(
        `Created ${plan.projectName} (${writtenFiles.length} files) from template ${plan.templateId}`,
      );
    }

    return {
      projectName: plan.projectName,
      targetDirectory: plan.targetDirectory,
      templateId: plan.templateId,
      writtenFiles,
      dryRun,
    };
  }
}
