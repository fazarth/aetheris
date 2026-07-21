import { AETHERIS_VERSION } from '../version.js';
import type {
  AetherisConfig,
  IFileSystem,
  IPluginRegistry,
  ITemplateRepository,
} from './ports.js';

export type DoctorStatus = 'ok' | 'warn' | 'fail';

export interface DoctorCheck {
  readonly id: string;
  readonly status: DoctorStatus;
  readonly message: string;
}

export interface DoctorReport {
  readonly version: string;
  readonly node: string;
  readonly cwd: string;
  readonly pluginsRoot: string;
  readonly checks: readonly DoctorCheck[];
  readonly ok: boolean;
}

export interface RunDoctorDependencies {
  readonly fs: IFileSystem;
  readonly templates: ITemplateRepository;
  readonly plugins: IPluginRegistry;
  readonly config: AetherisConfig;
  readonly cwd: string;
  readonly pluginsRoot: string;
  readonly packageTemplatesRoot: string;
}

export class RunDoctor {
  constructor(private readonly deps: RunDoctorDependencies) {}

  async execute(): Promise<DoctorReport> {
    const checks: DoctorCheck[] = [];
    const nodeMajor = Number.parseInt(process.versions.node.split('.')[0] ?? '0', 10);

    checks.push({
      id: 'node-version',
      status: nodeMajor >= 20 ? 'ok' : 'fail',
      message:
        nodeMajor >= 20
          ? `Node.js ${process.versions.node} (>=20 required)`
          : `Node.js ${process.versions.node} is below required >=20`,
    });

    const templatesRootExists = await this.deps.fs.exists(
      this.deps.packageTemplatesRoot,
    );
    checks.push({
      id: 'package-templates',
      status: templatesRootExists ? 'ok' : 'fail',
      message: templatesRootExists
        ? `Package templates root present: ${this.deps.packageTemplatesRoot}`
        : `Package templates root missing: ${this.deps.packageTemplatesRoot}`,
    });

    const templateIds = await this.deps.templates.listTemplateIds();
    checks.push({
      id: 'templates-available',
      status: templateIds.length > 0 ? 'ok' : 'fail',
      message:
        templateIds.length > 0
          ? `${templateIds.length} template(s): ${templateIds.join(', ')}`
          : 'No templates discovered',
    });

    const plugins = this.deps.plugins.list();
    const local = plugins.filter((p) => p.source === 'local');
    const withIntegrity = local.filter((p) => p.integrity).length;
    checks.push({
      id: 'plugins-loaded',
      status: 'ok',
      message: `${plugins.length} plugin(s) loaded (${local.length} local, ${withIntegrity} with integrity)`,
    });

    const pluginsRootExists = await this.deps.fs.exists(this.deps.pluginsRoot);
    checks.push({
      id: 'plugins-root',
      status: pluginsRootExists ? 'ok' : 'warn',
      message: pluginsRootExists
        ? `Plugins root exists: ${this.deps.pluginsRoot}`
        : `Plugins root not found (ok if unused): ${this.deps.pluginsRoot}`,
    });

    const configPath = this.deps.fs.join(this.deps.cwd, 'aetheris.config.json');
    const hasConfig = await this.deps.fs.exists(configPath);
    checks.push({
      id: 'config-file',
      status: 'ok',
      message: hasConfig
        ? `Config present: ${configPath}`
        : 'No aetheris.config.json in cwd (defaults apply)',
    });

    if (this.deps.config.template) {
      const known = templateIds.includes(this.deps.config.template);
      checks.push({
        id: 'config-template',
        status: known ? 'ok' : 'warn',
        message: known
          ? `Config template "${this.deps.config.template}" resolves`
          : `Config template "${this.deps.config.template}" is not available`,
      });
    }

    const ok = checks.every((c) => c.status !== 'fail');
    return {
      version: AETHERIS_VERSION,
      node: process.versions.node,
      cwd: this.deps.cwd,
      pluginsRoot: this.deps.pluginsRoot,
      checks,
      ok,
    };
  }
}
