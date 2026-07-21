#!/usr/bin/env node
import { createContainer } from '../../composition/container.js';
import { buildProgram } from './program.js';

async function main(): Promise<void> {
  const container = createContainer();
  const program = buildProgram(container);

  try {
    await program.parseAsync(process.argv);
  } catch {
    // Commander / action already set exitCode and logged.
    // Ensure non-zero for uncaught action failures.
    if (process.exitCode === undefined || process.exitCode === 0) {
      process.exitCode = 1;
    }
  }
}

void main();
