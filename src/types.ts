/** Finding severity. `failOn` compares against this order: low < medium < high. */
export type Severity = 'low' | 'medium' | 'high';

/** Supported regulators. */
export type Regulator = 'FCA' | 'CFPB' | 'FCAC';

/**
 * The declarative compliance manifest a team maintains — a structured
 * description of a product/journey/firm config. Loosely typed on purpose; rules
 * read it defensively, so missing sections simply count as "not evidenced".
 */
export type Manifest = Record<string, unknown>;

/**
 * One checkable obligation. `violated` returns true when the obligation is NOT
 * satisfied by the manifest. Each rule cites the control it maps to.
 *
 * These rules are illustrative engineering aids, not legal advice — see the
 * README. Interpretations vary by jurisdiction and product and must be reviewed
 * by a qualified compliance/legal SME.
 */
export interface Rule {
  id: string;
  /** Source control reference, e.g. `FCA PRIN 2A.4 (Price & Value)`. */
  control: string;
  regulator: Regulator;
  severity: Severity;
  /** Message shown when the rule is violated. */
  message: string;
  violated: (manifest: Manifest) => boolean;
}

/** A named set of rules for one regulator. */
export interface Pack {
  id: string;
  regulator: Regulator;
  label: string;
  rules: Rule[];
}

/** A single violation. */
export interface Finding {
  ruleId: string;
  control: string;
  regulator: Regulator;
  severity: Severity;
  message: string;
}

export interface LintOptions {
  /** Pack ids to run (e.g. `['fca','cfpb']`). Defaults to all packs. */
  packs?: string[];
  /** Minimum severity that marks the result as failed. Defaults to `high`. */
  failOn?: Severity;
}

export interface LintResult {
  findings: Finding[];
  /** True when any finding's severity is at or above `failOn`. */
  failed: boolean;
  failOn: Severity;
  /** Pack ids that were evaluated. */
  checked: string[];
}
