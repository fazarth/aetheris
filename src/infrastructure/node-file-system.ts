import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { IFileSystem } from '../application/ports.js';

export class NodeFileSystem implements IFileSystem {
  exists(target: string): Promise<boolean> {
    return fs
      .access(target)
      .then(() => true)
      .catch(() => false);
  }

  async isDirectory(target: string): Promise<boolean> {
    try {
      const stat = await fs.stat(target);
      return stat.isDirectory();
    } catch {
      return false;
    }
  }

  async isEmptyDirectory(target: string): Promise<boolean> {
    const entries = await fs.readdir(target);
    return entries.length === 0;
  }

  async ensureDir(target: string): Promise<void> {
    await fs.mkdir(target, { recursive: true });
  }

  async writeFile(target: string, content: string): Promise<void> {
    await fs.writeFile(target, content, 'utf8');
  }

  async readFile(target: string): Promise<string> {
    return fs.readFile(target, 'utf8');
  }

  async readFileBuffer(target: string): Promise<Uint8Array> {
    const buf = await fs.readFile(target);
    return new Uint8Array(buf);
  }

  join(...parts: string[]): string {
    return path.join(...parts);
  }

  resolve(...parts: string[]): string {
    return path.resolve(...parts);
  }

  dirname(target: string): string {
    return path.dirname(target);
  }

  relative(from: string, to: string): string {
    return path.relative(from, to);
  }
}
