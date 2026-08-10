import { ElementValue } from './elements.js'

/**
 * First-layer, inline empty-state hints — one direct instruction per element
 * type, rendered inside an empty element section on the component card.
 *
 * Canonical source for every consumer (workspace cards, the public
 * playground). Keyed by `ElementValue` so a vocabulary rename
 * fails typecheck here rather than silently dropping a hint. The *second
 * layer* (on-demand method guidance) is `ELEMENT_GUIDANCE` in @skhema/types.
 */
export const ELEMENT_HINTS: Record<ElementValue, string> = {
  key_challenge:
    'State an existing, foreseeable, or hypothetical key challenge',
  fact: 'State a verifiable fact that supports the key challenge exists now, or may arise',
  impact:
    'State the specific aspects or areas of the business that will be most impacted by the challenge',
  guiding_policy:
    'Define a provisional policy that shapes an approach, method, or move to overcome the challenge',
  competitor_move:
    'State the overall approach, method, or move of competitors, observed or anticipated, in addressing the same stated challenge',
  scope:
    'Define the parameters — category, segment — that narrow a guiding policy, and narrow the competitive field',
  constraint:
    'Name any known constraint on the approach that may limit downstream decisions',
  solution:
    'Propose a generalized solution to the challenge, consistent with the Guiding Policy',
  assumption_hypothesis:
    'State the assumptions and hypothesis that underpin the solution',
  experiment:
    'Define the experiment — method, measure, threshold — that tests the hypothesis',
  action:
    'Define the specific actions to execute the solution, and address any known risks',
  investment:
    'Specify the investment — money, people, or time — the solution requires',
  estimate:
    'Provide quantitative estimates or projections that size the solution, the expected return, and timeframe',
  baseline: 'Record the measures that accurately depict the current state',
  outcome: 'Define the primary and secondary target outcomes',
  performance_variable:
    'Identify all independent variables that may have a material influence on the primary or secondary outcomes',
  capability:
    'Name a capability, including activities and competencies required to underpin the strategy',
  system: 'Specify the management systems required to support the strategy',
  principle: 'State a principle that governs decisions when trade-offs arise',
}
