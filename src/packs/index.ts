import type { Pack } from '../types.js';
import { fcaPack } from './fca.js';
import { cfpbPack } from './cfpb.js';
import { fcacPack } from './fcac.js';

/** All built-in packs, keyed by id. */
export const PACKS: Record<string, Pack> = {
  fca: fcaPack,
  cfpb: cfpbPack,
  fcac: fcacPack,
};

export { fcaPack, cfpbPack, fcacPack };
