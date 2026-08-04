import type { ComponentValue, ElementValue } from '../vocabulary/index.js'

/**
 * Light, dependency-free source of the display metadata shared by the full
 * method definitions and the tree-shakeable `@skhema/method/display` entry.
 *
 * This file is the single source of truth for element examples, the canonical
 * one-line element descriptions, and the canonical component descriptions. It
 * deliberately imports nothing but vocabulary value types, so importing it (via
 * the display entry) pulls no method slots, rules, validators, or relationship
 * data into a consumer bundle.
 *
 * `definitions.ts` reads back from here so the full `elementDefinitions` keep a
 * single copy of every example and derive `rules.diagnostics.insufficient` from
 * the same description string exposed to consumers.
 */

export interface ElementDisplaySource {
  /** Canonical one-line statement of what the element must express. */
  description: string
  /**
   * Plain-language one-liner for a reader naive to the Skhema vocabulary
   * (reviewer-orientation register; ratified 2026-08-04). Complements
   * `description`, which is authoring-normative.
   */
  gloss: string
  /** Canonical example phrasings, in presentation order. */
  examples: string[]
}

export interface ComponentDisplaySource {
  /** Canonical one-line statement of what the component captures. */
  description: string
}

export const ELEMENT_DISPLAY_SOURCE: Record<
  ElementValue,
  ElementDisplaySource
> = {
  key_challenge: {
    gloss: 'the specific problem this strategy exists to solve',
    description:
      'A key challenge must identify who is facing the challenge, what pressure is creating it, and why it matters.',
    examples: [
      'Anti-competition laws in Australia hinder the ability to grow through acquisitions.',
    ],
  },
  supporting_fact: {
    gloss: 'evidence for why the challenge is real',
    description:
      'A supporting fact must identify what is being measured or observed and state the evidence clearly.',
    examples: [
      'Q1 FY24 sales reached $1.5M, 18% below the prior year.',
      'Foot traffic declined 12% across metropolitan stores over the past two quarters.',
    ],
  },
  impact: {
    gloss: 'what the challenge costs if left unaddressed',
    description:
      'An impact must identify what is affected and explain how the challenge creates that effect.',
    examples: [
      'Employee turnover rates increase substantially when aggressive price competition limits earnings potential for sales personnel dependent on commission-based income.',
      'Interest rate adjustments accelerate the depreciation of inventory holdings, reducing the collateral value available for securing additional floor plan financing.',
      'Customer acquisition costs may remain high due to high percentage of offline media spend.',
    ],
  },
  guiding_policy: {
    gloss: 'the overall approach you\'re committing to',
    description:
      'A guiding policy must state a strategic action and the object it acts on.',
    examples: [
      'Use dynamically adjusted prices during off-peak periods.',
      'Shift down market to lower priced goods.',
      'Focus on secondary sale periods.',
      'Use network effects to expand our audience and identify new customer segments.',
    ],
  },
  competitor_move: {
    gloss: 'what others in your space are doing',
    description:
      'A competitor move must identify the actor making the move and the move being made.',
    examples: [
      'Competitors will reduce stock levels at similar rates to maintain lower inventory costs.',
      'Google may impose restrictions on third-party applications, making access to distribution channels more difficult.',
    ],
  },
  scope: {
    gloss: 'where you will and won\'t play',
    description:
      'A scope element must define what is included, excluded, or bounded.',
    examples: [
      'Open new stores in Australia and New Zealand.',
      'Target women 25-45 years old.',
      'Prioritize API-driven integrations with enterprise resource planning platforms.',
    ],
  },
  constraint: {
    gloss: 'a limit the approach must respect',
    description:
      'A constraint must identify the source of the limitation and the limitation it imposes.',
    examples: [
      'Differences in advertising regulations across geographic regions means some campaigns cannot be replicated.',
      'Production line volumes cannot exceed 2,000 units per day.',
    ],
  },
  solution: {
    gloss: 'a strategic option you\'d pursue',
    description:
      'A solution must identify the strategic option or intervention being considered.',
    examples: [
      'Remove poor profit margin products.',
      'Exit the Australian market.',
      'Divest Catch of the Day and seek to acquire major global brand.',
    ],
  },
  assumption_hypothesis: {
    gloss: 'a belief the work depends on',
    description:
      'An assumption hypothesis must state the belief or condition that needs to be true.',
    examples: [
      'Younger women are willing to pay a premium for prestige-like products sold through traditional mass channels.',
      'Price reductions improve sales growth if increased customer transaction volume offsets a reduction in average spend.',
    ],
  },
  experiment: {
    gloss: 'a test to validate an assumption',
    description: 'An experiment must state the test action to perform.',
    examples: [
      'Conduct a market test by launching a limited edition prestige-like Olay product in select mass channels.',
      'Model scenario with 4, 6, and 8 year projections.',
    ],
  },
  action: {
    gloss: 'a step someone will take',
    description:
      'An action must state the concrete task, decision, or implementation step to perform.',
    examples: [
      'Collaborate with retail partners to create a masstige in-store experience for Olay products.',
      'Identify 10 new stores based on site selection analysis.',
    ],
  },
  investment: {
    gloss: 'money or resources committed',
    description:
      'An investment must identify the commitment amount and what is being invested in.',
    examples: ['Return on Invested Capital.'],
  },
  estimate: {
    gloss: 'expected size or effort of the work',
    description:
      'An estimate must state what is being estimated and the estimated amount or range.',
    examples: [
      '500,000 new sales in first half.',
      'Incremental 1% gain in soft goods market share equals a $34m revenue opportunity.',
    ],
  },
  baseline: {
    gloss: 'where things stand today',
    description:
      'A baseline must identify what is measured and the starting value or condition.',
    examples: [
      'Q1 FY24 sales reached $1.5M.',
      '5,000 SKUs have a profit margin below 25%.',
    ],
  },
  outcome: {
    gloss: 'the result you\'re aiming for',
    description:
      'An outcome must identify the target object and the desired value or state.',
    examples: [
      '$2 million revenue by 2025.',
      'Total sales for Q3 FY25 to exceed $1.6M.',
    ],
  },
  performance_variable: {
    gloss: 'a measure you\'ll track to judge progress',
    description:
      'A performance variable must identify the metric or indicator to track.',
    examples: [
      'Average number of units sold per retailer.',
      'Weekly foot traffic exceeds 500.',
    ],
  },
  capability: {
    gloss: 'a skill or capacity the organisation needs',
    description:
      'A capability must identify the organizational ability required to support the strategy.',
    examples: [
      'Inventory management: hold less stock and replenish on demand.',
      'Strategic site selection analysis with GIS competency.',
    ],
  },
  system: {
    gloss: 'a process or tool that supports execution',
    description:
      'A system must identify the process, tool, governance mechanism, or routine that supports execution.',
    examples: [
      'Implementation of a strategic sales management system focusing on high margin products.',
      'Daily store foot traffic analysis.',
    ],
  },
  principle: {
    gloss: 'a working rule the organisation holds to',
    description:
      'A principle must state the durable rule or standard that should guide decisions.',
    examples: [
      'Prioritize domestic market before considering international expansion.',
      'Put the customer first.',
    ],
  },
}

export const COMPONENT_DISPLAY_SOURCE: Record<
  ComponentValue,
  ComponentDisplaySource
> = {
  diagnosis: {
    description:
      'Frames the strategic situation: the key challenge, the facts that evidence it, and the impact of leaving it unaddressed.',
  },
  method: {
    description:
      'Sets the guiding policy and positioning chosen to address the challenge, together with the scope, constraints, and competitor moves that shape it.',
  },
  initiatives: {
    description:
      'The coherent portfolio of solutions, experiments, and actions that carry out the guiding policy, with their assumptions, investments, and estimates.',
  },
  measures: {
    description:
      'Defines how progress is judged: the baselines, target outcomes, and performance variables that track whether the strategy is working.',
  },
  support: {
    description:
      'The capabilities, systems, and principles that sustain execution of the strategy over time.',
  },
}
