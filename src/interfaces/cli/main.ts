#!/usr/bin/env node
import { createContainer } from '../../composition/container.js';
import { buildProgram } from './program.js';

async function main(): Promise<void> {
  try {
    const container = await createContainer();
    const program = buildProgram(container);
    await program.parseAsync(process.argv);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Error: ${message}`);
    process.exitCode = 1;
  }
}

void main();
