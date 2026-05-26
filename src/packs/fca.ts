import type { Pack } from '../types.js';
import { isTrue } from '../get.js';

/**
 * FCA pack — a curated, illustrative subset of Consumer Duty (PRIN 2A) and CONC
 * obligations expressed as objectively-checkable assertions over the manifest.
 *
 * NOT LEGAL ADVICE. These checks are engineering aids and a starting point;
 * interpretation varies by product and circumstance and must be reviewed by a
 * qualified compliance/legal subject-matter expert.
 */
export const fcaPack: Pack = {
  id: 'fca',
  regulator: 'FCA',
  label: 'FCA — Consumer Duty & CONC (illustrative)',
  rules: [
    {
      id: 'fca-cd-target-market',
      control: 'FCA PRIN 2A.3 (Products & Services outcome)',
      regulator: 'FCA',
      severity: 'medium',
      message: 'No defined target market recorded for the product (consumerDuty.targetMarket.defined).',
      violated: (m) => !isTrue(m, 'consumerDuty.targetMarket.defined'),
    },
    {
      id: 'fca-cd-fair-value',
      control: 'FCA PRIN 2A.4 (Price & Value outcome)',
      regulator: 'FCA',
      severity: 'high',
      message: 'No completed fair value assessment recorded (consumerDuty.fairValueAssessment.completed).',
      violated: (m) => !isTrue(m, 'consumerDuty.fairValueAssessment.completed'),
    },
    {
      id: 'fca-cd-understanding',
      control: 'FCA PRIN 2A.5 (Consumer Understanding outcome)',
      regulator: 'FCA',
      severity: 'medium',
      message: 'Communications not recorded as tested for consumer understanding (consumerDuty.consumerUnderstanding.testedComms).',
      violated: (m) => !isTrue(m, 'consumerDuty.consumerUnderstanding.testedComms'),
    },
    {
      id: 'fca-cd-support',
      control: 'FCA PRIN 2A.6 (Consumer Support outcome)',
      regulator: 'FCA',
      severity: 'medium',
      message: 'No consumer support arrangements recorded (consumerDuty.consumerSupport.defined).',
      violated: (m) => !isTrue(m, 'consumerDuty.consumerSupport.defined'),
    },
    {
      id: 'fca-cd-vulnerable',
      control: 'FCA FG21/1 (Vulnerable customers) / PRIN 2A',
      regulator: 'FCA',
      severity: 'medium',
      message: 'No vulnerable-customer policy recorded (consumerDuty.vulnerableCustomers.policy).',
      violated: (m) => !isTrue(m, 'consumerDuty.vulnerableCustomers.policy'),
    },
    {
      id: 'fca-conc-adequate-explanations',
      control: 'FCA CONC 4.2 (Adequate explanations)',
      regulator: 'FCA',
      severity: 'high',
      message: 'Adequate pre-contract explanations not recorded (preContract.adequateExplanations).',
      violated: (m) => !isTrue(m, 'preContract.adequateExplanations'),
    },
    {
      id: 'fca-conc-creditworthiness',
      control: 'FCA CONC 5.2A (Creditworthiness assessment)',
      regulator: 'FCA',
      severity: 'high',
      message: 'No creditworthiness assessment recorded (creditAssessment.creditworthiness.performed).',
      violated: (m) => !isTrue(m, 'creditAssessment.creditworthiness.performed'),
    },
    {
      id: 'fca-conc-affordability',
      control: 'FCA CONC 5.2A (Affordability)',
      regulator: 'FCA',
      severity: 'high',
      message: 'No affordability assessment recorded (creditAssessment.affordability.performed).',
      violated: (m) => !isTrue(m, 'creditAssessment.affordability.performed'),
    },
    {
      id: 'fca-repr-apr',
      control: 'FCA CONC 3 / representative APR with example',
      regulator: 'FCA',
      severity: 'medium',
      message: 'Representative APR with a worked example not evidenced (disclosures.representativeAPR.present + .workedExample).',
      violated: (m) => !(isTrue(m, 'disclosures.representativeAPR.present') && isTrue(m, 'disclosures.representativeAPR.workedExample')),
    },
  ],
};
