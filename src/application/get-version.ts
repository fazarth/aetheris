import { getAetherisVersion } from '../version.js';

export class GetVersion {
  execute(): string {
    return getAetherisVersion();
  }
}
