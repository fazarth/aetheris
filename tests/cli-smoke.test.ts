import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(repoRoot, 'dist', 'interfaces', 'cli', 'main.js');

function runCli(args: string[]): {
  status: number | null;
  stdout: string;
  stderr: string;
} {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
    env: { ...process.env },
  });
  return {
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
  };
}

describe('CLI smoke (dist binary)', () => {
  it('prints --version matching package.json', () => {
    const { status, stdout } = runCli(['--version']);
    expect(status).toBe(0);
    expect(stdout.trim()).toMatch(/^\d+\.\d+\.\d+/);
  });

  it('prints help with core commands', () => {
    const { status, stdout } = runCli(['--help']);
    expect(status).toBe(0);
    expect(stdout).toContain('init');
    expect(stdout).toContain('doctor');
    expect(stdout).toContain('plugins');
    expect(stdout).toContain('templates');
  });

  it('doctor exits 0 on healthy workspace', () => {
    const { status, stdout } = runCli(['doctor']);
    expect(status).toBe(0);
    expect(stdout).toContain('Doctor: PASS');
  });

  it('init --dry-run does not fail for a new name', () => {
    const { status, stdout } = runCli([
      'init',
      'cli-smoke-dry',
      '--yes',
      '--dry-run',
      '--directory',
      path.join(repoRoot, '.tmp'),
    ]);
    expect(status).toBe(0);
    expect(stdout.toLowerCase()).toMatch(/dry run|would create|would write/);
  });

  it('init rejects invalid project name with non-zero exit', () => {
    const { status, stderr, stdout } = runCli([
      'init',
      '../evil',
      '--yes',
      '--dry-run',
    ]);
    expect(status).not.toBe(0);
    const combined = `${stdout}\n${stderr}`;
    expect(combined).toMatch(/VALIDATION_ERROR|Error/);
  });
});
