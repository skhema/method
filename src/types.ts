import type { ComponentValue, ElementValue } from './vocabulary/index.js'

export type ExpectedMood = 'indicative' | 'imperative' | 'noun_phrase'

export type SlotCardinality =
  | 'zero_or_one'
  | 'exactly_one'
  | 'zero_or_more'
  | 'one_or_more'

export type SlotEvidenceRequirement =
  | 'explicit_span_required'
  | 'explicit_or_inferred'
  | 'not_required'

export type SlotInferencePolicy =
  | 'not_allowed'
  | 'allowed'
  | 'required_when_missing'

export type RelationshipCardinality =
  | 'zero_or_one'
  | 'one_or_one'
  | 'zero_or_more'
  | 'one_or_more'

export type RelationshipEvidenceRequirement =
  | 'explicit_link'
  | 'semantic_alignment'
  | 'entity_overlap'
  | 'not_required'

export type RelationshipScope =
  | 'same_element'
  | 'same_component'
  | 'same_strategy'
  | 'same_workspace'

export interface MethodDiagnosticMessages {
  missing?: string
  weak?: string
  invalid?: string
}

export interface ElementMethodRules {
  examplesRequired: boolean
  minimumRequiredSlots: number
  allowInference: boolean
  diagnostics: MethodDiagnosticMessages & {
    wrongMood?: string
    insufficient?: string
  }
}

export interface ComponentDefinition {
  type: ComponentValue
  label: string
  acronym: string
  position: number
}

export interface MethodSlotDefinition {
  id: string
  label: string
  description: string
  required: boolean
  substitutable: boolean
  cardinality: SlotCardinality
  evidence: SlotEvidenceRequirement
  inference: SlotInferencePolicy
  acceptedEntityTypes: string[]
  diagnostics: MethodDiagnosticMessages
  examples?: string[]
}

export interface SyntacticSlotDefinition {
  id: string
  label: string
  description: string
  required: boolean
}

export interface ElementDefinition {
  type: ElementValue
  label: string
  acronym: string
  component: ComponentValue
  position: number
  expectedMood: ExpectedMood
  aliases?: string[]
  syntacticSlots: SyntacticSlotDefinition[]
  methodSlots: MethodSlotDefinition[]
  allowedEntityTypes?: string[]
  examples: string[]
  rules: ElementMethodRules
}

export interface ElementRelationshipDefinition {
  source: ElementValue
  target: ElementValue
  type: string
  label: string
  description: string
  cardinality: RelationshipCardinality
  requiredForCompleteness: boolean
  evidence: RelationshipEvidenceRequirement
  scope: RelationshipScope[]
  diagnostics: MethodDiagnosticMessages
}

export type MethodSpecIssueSeverity = 'error' | 'warning'

export interface MethodSpecIssue {
  severity: MethodSpecIssueSeverity
  code: string
  message: string
  path: string
}
