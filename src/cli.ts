#!/usr/bin/env node
import { lint } from './lint.js';
import { loadManifest } from './load-manifest.js';
import { formatText, formatJson } from './report.js';
import type { Severity } from './types.js';

interface Args {
  manifest?: string;
  packs?: string[];
  failOn: Severity;
  format: 'table' | 'json';
  help: boolean;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { failOn: 'high', format: 'table', help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    const next = (): string => {
      const v = argv[i + 1];
      if (v === undefined) throw new Error(`Missing value for ${a}`);
      i += 1;
      return v;
    };
    if (a === '--manifest' || a === '-m') args.manifest = next();
    else if (a === '--packs' || a === '-p') args.packs = next().split(',').map((s) => s.trim()).filter(Boolean);
    else if (a === '--fail-on') args.failOn = next() as Severity;
    else if (a === '--format' || a === '-f') args.format = next() as 'table' | 'json';
    else if (a === '--help' || a === '-h') args.help = true;
    else if (!a.startsWith('-') && !args.manifest) args.manifest = a;
    else throw new Error(`Unknown argument: ${a}`);
  }
  return args;
}

const USAGE = `conc-lint — check a compliance manifest against regulatory rule packs

Usage:
  conc-lint --manifest <file> [--packs fca,cfpb,fcac] [--fail-on high|medium|low] [--format table|json]

Options:
  -m, --manifest <file>   JSON or YAML compliance manifest (required)
  -p, --packs <ids>       Comma-separated pack ids (default: all: fca,cfpb,fcac)
      --fail-on <sev>      Minimum severity that fails the run (default: high)
  -f, --format <fmt>      Output format: table (default) or json
  -h, --help              Show this help

Exit code is non-zero when a finding meets the --fail-on threshold.

NOT LEGAL ADVICE — findings are illustrative engineering aids and require SME review.`;

async function main(): Promise<void> {
  let args: Args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`${(err as Error).message}\n\n${USAGE}\n`);
    process.exit(2);
    return;
  }

  if (args.help || !args.manifest) {
    process.stdout.write(`${USAGE}\n`);
    process.exit(args.help ? 0 : 2);
    return;
  }

  if (!['low', 'medium', 'high'].includes(args.failOn)) {
    process.stderr.write(`Invalid --fail-on '${args.failOn}' (use low, medium or high)\n`);
    process.exit(2);
    return;
  }

  try {
    const manifest = await loadManifest(args.manifest);
    const result = lint(manifest, { packs: args.packs, failOn: args.failOn });
    process.stdout.write(`${args.format === 'json' ? formatJson(result) : formatText(result)}\n`);
    process.exit(result.failed ? 1 : 0);
  } catch (err) {
    process.stderr.write(`Error: ${(err as Error).message}\n`);
    process.exit(2);
  }
}

void main();
