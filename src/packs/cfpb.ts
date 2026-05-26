import type { Pack } from '../types.js';
import { isTrue, isNonEmptyArray } from '../get.js';

/**
 * CFPB (US) pack — illustrative checks drawn from Reg Z / TILA, Reg B / ECOA and
 * UDAAP principles.
 *
 * NOT LEGAL ADVICE. Engineering aids only; review with a qualified US compliance
 * SME for your products and circumstances.
 */
export const cfpbPack: Pack = {
  id: 'cfpb',
  regulator: 'CFPB',
  label: 'CFPB — Reg Z / Reg B / UDAAP (illustrative)',
  rules: [
    {
      id: 'cfpb-regz-apr',
      control: 'CFPB Reg Z / TILA §1026 (APR disclosure)',
      regulator: 'CFPB',
      severity: 'high',
      message: 'APR not recorded as disclosed (disclosures.representativeAPR.present).',
      violated: (m) => !isTrue(m, 'disclosures.representativeAPR.present'),
    },
    {
      id: 'cfpb-regz-finance-charge',
      control: 'CFPB Reg Z / TILA (Finance charge / total of payments)',
      regulator: 'CFPB',
      severity: 'high',
      message: 'Total charge for credit not recorded as disclosed (disclosures.totalChargeForCredit.present).',
      violated: (m) => !isTrue(m, 'disclosures.totalChargeForCredit.present'),
    },
    {
      id: 'cfpb-regb-adverse-action',
      control: 'CFPB Reg B / ECOA §1002.9 (Adverse action notice)',
      regulator: 'CFPB',
      severity: 'high',
      message: 'Adverse-action notice with specific reasons not recorded (adverseAction.provided + adverseAction.reasons[]).',
      violated: (m) => !(isTrue(m, 'adverseAction.provided') && isNonEmptyArray(m, 'adverseAction.reasons')),
    },
    {
      id: 'cfpb-udaap-fee-transparency',
      control: 'CFPB UDAAP (Fee transparency)',
      regulator: 'CFPB',
      severity: 'medium',
      message: 'Fees not enumerated/disclosed (disclosures.fees[]).',
      violated: (m) => !isNonEmptyArray(m, 'disclosures.fees'),
    },
  ],
};
