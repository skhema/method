export const ELEMENT_TYPES = {
  KEY_CHALLENGE: {
    value: 'key_challenge',
    label: 'Key Challenge',
    acronym: 'CHL',
  },
  SUPPORTING_FACT: {
    value: 'supporting_fact',
    label: 'Supporting Fact',
    acronym: 'FCT',
  },
  IMPACT: {
    value: 'impact',
    label: 'Impact',
    acronym: 'IMP',
  },
  GUIDING_POLICY: {
    value: 'guiding_policy',
    label: 'Guiding Policy',
    acronym: 'POL',
  },
  COMPETITOR_MOVE: {
    value: 'competitor_move',
    label: 'Competitor Move',
    acronym: 'CMV',
  },
  SCOPE: {
    value: 'scope',
    label: 'Scope',
    acronym: 'SCP',
  },
  CONSTRAINT: {
    value: 'constraint',
    label: 'Constraint',
    acronym: 'CST',
  },
  SOLUTION: {
    value: 'solution',
    label: 'Solution',
    acronym: 'SOL',
  },
  ASSUMPTION_HYPOTHESIS: {
    value: 'assumption_hypothesis',
    label: 'Assumption Hypothesis',
    acronym: 'HYP',
  },
  EXPERIMENT: {
    value: 'experiment',
    label: 'Experiment',
    acronym: 'EXP',
  },
  ACTION: {
    value: 'action',
    label: 'Action',
    acronym: 'ACT',
  },
  INVESTMENT: {
    value: 'investment',
    label: 'Investment',
    acronym: 'INV',
  },
  ESTIMATE: {
    value: 'estimate',
    label: 'Estimate',
    acronym: 'EST',
  },
  BASELINE: {
    value: 'baseline',
    label: 'Baseline',
    acronym: 'BSL',
  },
  OUTCOME: {
    value: 'outcome',
    label: 'Outcome',
    acronym: 'OCM',
  },
  PERFORMANCE_VARIABLE: {
    value: 'performance_variable',
    label: 'Performance Variable',
    acronym: 'VAR',
  },
  CAPABILITY: {
    value: 'capability',
    label: 'Capability',
    acronym: 'CAP',
  },
  SYSTEM: {
    value: 'system',
    label: 'System',
    acronym: 'SYS',
  },
  PRINCIPLE: {
    value: 'principle',
    label: 'Principle',
    acronym: 'PRN',
  },
} as const

export type ElementType = (typeof ELEMENT_TYPES)[keyof typeof ELEMENT_TYPES]

export type ElementTypeKey = keyof typeof ELEMENT_TYPES

export type ElementValue = ElementType['value']

export type ElementLabel = ElementType['label']

export type ElementAcronym = ElementType['acronym']
