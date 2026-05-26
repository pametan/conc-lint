import type { Manifest } from './types.js';

/** Resolve a dot-path against the manifest; returns undefined if any hop is missing. */
export function get(manifest: Manifest, path: string): unknown {
  let current: unknown = manifest;
  for (const key of path.split('.')) {
    if (current === null || typeof current !== 'object') return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

/** True when the value at `path` is strictly `true`. */
export function isTrue(manifest: Manifest, path: string): boolean {
  return get(manifest, path) === true;
}

/** True when the value at `path` is present (not undefined/null/false). */
export function isPresent(manifest: Manifest, path: string): boolean {
  const v = get(manifest, path);
  return v !== undefined && v !== null && v !== false;
}

/** True when the value at `path` is a non-empty array. */
export function isNonEmptyArray(manifest: Manifest, path: string): boolean {
  const v = get(manifest, path);
  return Array.isArray(v) && v.length > 0;
}
