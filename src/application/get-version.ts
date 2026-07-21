import { AETHERIS_VERSION } from '../version.js';

export class GetVersion {
  execute(): string {
    return AETHERIS_VERSION;
  }
}
