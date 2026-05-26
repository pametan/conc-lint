import type { Pack } from '../types.js';
import { isTrue } from '../get.js';

/**
 * FCAC (Canada) pack — illustrative checks for cost-of-borrowing and APR
 * disclosure and plain-language requirements.
 *
 * NOT LEGAL ADVICE. Engineering aids only; review with a qualified Canadian
 * compliance SME for your products and circumstances.
 */
export const fcacPack: Pack = {
  id: 'fcac',
  regulator: 'FCAC',
  label: 'FCAC — Cost of Borrowing / disclosure (illustrative)',
  rules: [
    {
      id: 'fcac-cost-of-borrowing',
      control: 'FCAC Cost of Borrowing (Banks) Regulations — disclosure',
      regulator: 'FCAC',
      severity: 'high',
      message: 'Cost-of-borrowing disclosure not recorded (disclosures.costOfBorrowing.present).',
      violated: (m) => !isTrue(m, 'disclosures.costOfBorrowing.present'),
    },
    {
      id: 'fcac-apr-disclosure',
      control: 'FCAC — APR disclosure',
      regulator: 'FCAC',
      severity: 'high',
      message: 'APR not recorded as disclosed (disclosures.representativeAPR.present).',
      violated: (m) => !isTrue(m, 'disclosures.representativeAPR.present'),
    },
    {
      id: 'fcac-plain-language',
      control: 'FCAC — plain-language disclosure',
      regulator: 'FCAC',
      severity: 'medium',
      message: 'Plain-language disclosure not recorded (communications.plainLanguage).',
      violated: (m) => !isTrue(m, 'communications.plainLanguage'),
    },
  ],
};
