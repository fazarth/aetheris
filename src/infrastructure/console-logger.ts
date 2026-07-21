import type { ILogger } from '../application/ports.js';

export class ConsoleLogger implements ILogger {
  info(message: string): void {
    console.log(message);
  }

  warn(message: string): void {
    console.warn(message);
  }

  error(message: string): void {
    console.error(message);
  }

  success(message: string): void {
    console.log(`✔ ${message}`);
  }
}
