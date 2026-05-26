import type { LintResult } from './types.js';

const DISCLAIMER =
  'conc-lint is an engineering aid, not legal advice. Findings are illustrative and ' +
  'must be reviewed by a qualified compliance/legal SME.';

/** Format a lint result as human-readable text for a terminal / CI log. */
export function formatText(result: LintResult): string {
  const lines: string[] = [];
  lines.push(`conc-lint — packs: ${result.checked.join(', ')} · fail-on: ${result.failOn}`);
  lines.push('');

  if (result.findings.length === 0) {
    lines.push('No findings.');
  } else {
    for (const f of result.findings) {
      const sev = f.severity.toUpperCase().padEnd(6);
      lines.push(`[${sev}] ${f.regulator}  ${f.control}`);
      lines.push(`         ${f.message}  (${f.ruleId})`);
    }
    lines.push('');
    const counts = { high: 0, medium: 0, low: 0 };
    for (const f of result.findings) counts[f.severity] += 1;
    lines.push(`${result.findings.length} finding(s): ${counts.high} high, ${counts.medium} medium, ${counts.low} low`);
    lines.push(result.failed ? `Result: FAIL (≥ ${result.failOn})` : 'Result: pass (below fail-on threshold)');
  }

  lines.push('');
  lines.push(DISCLAIMER);
  return lines.join('\n');
}

/** Format a lint result as JSON (stable shape for tooling). */
export function formatJson(result: LintResult): string {
  return JSON.stringify({ ...result, disclaimer: DISCLAIMER }, null, 2);
}
