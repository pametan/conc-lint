import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { lint, loadManifest, formatText, formatJson, PACKS } from '../src/index.js';
import type { Manifest } from '../src/index.js';

// ---- Rule packs over example manifests ----

test('each example manifest is clean under its own pack', async () => {
  const cases: Array<[string, string]> = [
    ['examples/personal-loan.fca.yaml', 'fca'],
    ['examples/credit-card.cfpb.yaml', 'cfpb'],
    ['examples/line-of-credit.fcac.yaml', 'fcac'],
  ];
  for (const [file, pack] of cases) {
    const manifest = await loadManifest(file);
    const result = lint(manifest, { packs: [pack] });
    assert.equal(result.findings.length, 0, `${file} under ${pack}: ${JSON.stringify(result.findings)}`);
    assert.equal(result.failed, false);
  }
});

test('an empty manifest produces findings and fails on high', () => {
  const result = lint({}, { packs: ['fca'] });
  assert.ok(result.findings.length > 0);
  assert.ok(result.findings.some((f) => f.severity === 'high'));
  assert.equal(result.failed, true);
});

test('every finding carries a control reference and regulator', () => {
  const result = lint({});
  for (const f of result.findings) {
    assert.ok(f.control.length > 0, 'control');
    assert.ok(['FCA', 'CFPB', 'FCAC'].includes(f.regulator));
    assert.ok(['low', 'medium', 'high'].includes(f.severity));
  }
});

// ---- fail-on threshold ----

test('fail-on threshold respects severity ordering', () => {
  // Satisfy all FCA *high* rules, but leave a *medium* rule (target market) unmet.
  const manifest: Manifest = {
    consumerDuty: {
      fairValueAssessment: { completed: true },
      // targetMarket / understanding / support / vulnerable omitted -> medium findings
    },
    preContract: { adequateExplanations: true },
    creditAssessment: { creditworthiness: { performed: true }, affordability: { performed: true } },
    disclosures: { representativeAPR: { present: true, workedExample: true } },
  };
  const onHigh = lint(manifest, { packs: ['fca'], failOn: 'high' });
  assert.ok(onHigh.findings.length > 0);
  assert.ok(!onHigh.findings.some((f) => f.severity === 'high'));
  assert.equal(onHigh.failed, false, 'no high findings -> passes at fail-on high');

  const onMedium = lint(manifest, { packs: ['fca'], failOn: 'medium' });
  assert.equal(onMedium.failed, true, 'medium findings -> fails at fail-on medium');
});

// ---- pack selection ----

test('defaults to all packs and rejects unknown packs', () => {
  const all = lint({});
  assert.deepEqual(all.checked.sort(), Object.keys(PACKS).sort());
  assert.throws(() => lint({}, { packs: ['nope'] }), /Unknown pack/);
});

test('CFPB adverse-action needs both the flag and reasons', () => {
  const noReasons = lint({ adverseAction: { provided: true, reasons: [] } }, { packs: ['cfpb'] });
  assert.ok(noReasons.findings.some((f) => f.ruleId === 'cfpb-regb-adverse-action'));
  const ok = lint({ adverseAction: { provided: true, reasons: ['x'] }, disclosures: { representativeAPR: { present: true }, totalChargeForCredit: { present: true }, fees: [{}] } }, { packs: ['cfpb'] });
  assert.ok(!ok.findings.some((f) => f.ruleId === 'cfpb-regb-adverse-action'));
});

// ---- manifest loading ----

test('loads JSON and YAML manifests', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'conclint-'));
  try {
    const jsonPath = join(dir, 'm.json');
    await writeFile(jsonPath, JSON.stringify({ communications: { plainLanguage: true } }));
    const m = await loadManifest(jsonPath);
    assert.equal((m as { communications: { plainLanguage: boolean } }).communications.plainLanguage, true);

    const yaml = await loadManifest('examples/line-of-credit.fcac.yaml');
    assert.equal((yaml as { product: { id: string } }).product.id, 'personal-loc-v1');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('rejects a non-object manifest', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'conclint-'));
  try {
    const p = join(dir, 'bad.json');
    await writeFile(p, '[1,2,3]');
    await assert.rejects(() => loadManifest(p), /must be an object/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

// ---- reporting ----

test('reports include the not-legal-advice disclaimer', () => {
  const result = lint({});
  assert.match(formatText(result), /not legal advice/i);
  const parsed = JSON.parse(formatJson(result));
  assert.match(parsed.disclaimer, /not legal advice/i);
  assert.ok(Array.isArray(parsed.findings));
});

// ---- CLI end-to-end ----

function runCli(args: string[]) {
  return spawnSync('node', ['--import', 'tsx', 'src/cli.ts', ...args], { encoding: 'utf8' });
}

test('CLI exits 0 on a clean manifest', () => {
  const r = runCli(['--manifest', 'examples/personal-loan.fca.yaml', '--packs', 'fca']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /No findings|Result: pass/);
});

test('CLI exits 1 when a high finding meets the threshold', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'conclint-'));
  try {
    const p = join(dir, 'empty.json');
    await writeFile(p, '{}');
    const r = runCli(['--manifest', p, '--packs', 'fca', '--fail-on', 'high']);
    assert.equal(r.status, 1, r.stdout + r.stderr);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('CLI exits 2 on bad usage', () => {
  const r = runCli(['--packs', 'fca']); // no manifest
  assert.equal(r.status, 2);
});
