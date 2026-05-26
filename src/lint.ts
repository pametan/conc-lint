import type { Finding, LintOptions, LintResult, Manifest, Severity } from './types.js';
import { PACKS } from './packs/index.js';

const SEVERITY_ORDER: Record<Severity, number> = { low: 0, medium: 1, high: 2 };

/**
 * Evaluate a manifest against the selected rule packs.
 *
 * @param manifest the compliance manifest (a plain object).
 * @param options  `packs` (default: all) and `failOn` (default: `high`).
 * @returns the findings, and whether the run `failed` at the `failOn` threshold.
 */
export function lint(manifest: Manifest, options: LintOptions = {}): LintResult {
  const failOn: Severity = options.failOn ?? 'high';
  const selected = options.packs && options.packs.length > 0 ? options.packs : Object.keys(PACKS);

  const findings: Finding[] = [];
  for (const id of selected) {
    const pack = PACKS[id];
    if (!pack) throw new Error(`Unknown pack: '${id}'. Available: ${Object.keys(PACKS).join(', ')}`);
    for (const rule of pack.rules) {
      if (rule.violated(manifest)) {
        findings.push({
          ruleId: rule.id,
          control: rule.control,
          regulator: rule.regulator,
          severity: rule.severity,
          message: rule.message,
        });
      }
    }
  }

  const failed = findings.some((f) => SEVERITY_ORDER[f.severity] >= SEVERITY_ORDER[failOn]);
  return { findings, failed, failOn, checked: selected };
}
