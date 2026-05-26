import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { parse as parseYaml } from 'yaml';
import type { Manifest } from './types.js';

/**
 * Load and parse a manifest from a JSON or YAML file (by extension). Throws a
 * clear error if the file isn't an object.
 */
export async function loadManifest(path: string): Promise<Manifest> {
  const raw = await readFile(path, 'utf8');
  const ext = extname(path).toLowerCase();
  const parsed: unknown = ext === '.json' ? JSON.parse(raw) : parseYaml(raw);
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`Manifest at ${path} must be an object`);
  }
  return parsed as Manifest;
}
