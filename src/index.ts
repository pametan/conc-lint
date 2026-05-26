/**
 * conc-lint — regulatory obligations (FCA Consumer Duty & CONC, CFPB, FCAC) as
 * CI-runnable checks over a declarative compliance manifest. Each rule maps a
 * control to a machine-checkable assertion.
 *
 * NOT LEGAL ADVICE. The rule packs are illustrative engineering aids and must be
 * reviewed by a qualified compliance/legal subject-matter expert.
 *
 * @packageDocumentation
 */
export { lint } from './lint.js';
export { loadManifest } from './load-manifest.js';
export { formatText, formatJson } from './report.js';
export { PACKS, fcaPack, cfpbPack, fcacPack } from './packs/index.js';
export { get, isTrue, isPresent, isNonEmptyArray } from './get.js';
export type {
  Severity,
  Regulator,
  Manifest,
  Rule,
  Pack,
  Finding,
  LintOptions,
  LintResult,
} from './types.js';
