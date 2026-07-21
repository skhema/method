import {
  elementDefinitions,
  elementRelationshipDefinitions,
} from './definitions.js'
import type {
  ElementDefinition,
  ElementRelationshipDefinition,
  MethodSlotDefinition,
  MethodSpecIssue,
} from './types.js'
import {
  COMPONENT_TYPES,
  ELEMENT_TYPES,
  SKHEMA_MAPPING,
} from './vocabulary/index.js'

const canonicalElementTypes = new Set(
  Object.values(ELEMENT_TYPES).map((element) => element.value)
)

const canonicalComponentTypes = new Set(
  Object.values(COMPONENT_TYPES).map((component) => component.value)
)

function issue(
  severity: MethodSpecIssue['severity'],
  code: string,
  path: string,
  message: string
): MethodSpecIssue {
  return { severity, code, path, message }
}

function validateSlot(
  element: ElementDefinition,
  slot: MethodSlotDefinition,
  index: number
): MethodSpecIssue[] {
  const path = `elements.${element.type}.methodSlots.${index}`
  const issues: MethodSpecIssue[] = []

  if (!slot.id) {
    issues.push(
      issue('error', 'slot_id_missing', path, 'Method slot id is required.')
    )
  }
  if (!slot.label) {
    issues.push(
      issue(
        'error',
        'slot_label_missing',
        path,
        'Method slot label is required.'
      )
    )
  }
  if (!slot.description) {
    issues.push(
      issue(
        'error',
        'slot_description_missing',
        path,
        'Method slot description is required.'
      )
    )
  }
  if (!slot.cardinality) {
    issues.push(
      issue(
        'error',
        'slot_cardinality_missing',
        path,
        'Method slot cardinality is required.'
      )
    )
  }
  if (!slot.evidence) {
    issues.push(
      issue(
        'error',
        'slot_evidence_missing',
        path,
        'Method slot evidence requirement is required.'
      )
    )
  }
  if (!slot.inference) {
    issues.push(
      issue(
        'error',
        'slot_inference_missing',
        path,
        'Method slot inference policy is required.'
      )
    )
  }
  if (!Array.isArray(slot.acceptedEntityTypes)) {
    issues.push(
      issue(
        'error',
        'slot_entity_types_invalid',
        path,
        'Method slot acceptedEntityTypes must be an array.'
      )
    )
  }
  if (!slot.diagnostics || typeof slot.diagnostics !== 'object') {
    issues.push(
      issue(
        'error',
        'slot_diagnostics_missing',
        path,
        'Method slot diagnostics are required.'
      )
    )
  }
  if (slot.required && !slot.diagnostics?.missing) {
    issues.push(
      issue(
        'warning',
        'slot_missing_diagnostic_absent',
        path,
        'Required method slots should provide a missing diagnostic.'
      )
    )
  }

  return issues
}

function validateElementDefinition(
  element: ElementDefinition
): MethodSpecIssue[] {
  const path = `elements.${element.type}`
  const issues: MethodSpecIssue[] = []

  if (!canonicalElementTypes.has(element.type)) {
    issues.push(
      issue(
        'error',
        'element_not_canonical',
        path,
        `${element.type} is not in the Skhema method vocabulary.`
      )
    )
  }
  if (!canonicalComponentTypes.has(element.component)) {
    issues.push(
      issue(
        'error',
        'component_not_canonical',
        path,
        `${element.component} is not in the Skhema method vocabulary.`
      )
    )
  }
  if (!element.expectedMood) {
    issues.push(
      issue(
        'error',
        'expected_mood_missing',
        path,
        'Expected mood is required.'
      )
    )
  }
  if (element.syntacticSlots.length === 0) {
    issues.push(
      issue(
        'error',
        'syntactic_slots_missing',
        path,
        'At least one syntactic slot is required.'
      )
    )
  }
  if (element.methodSlots.length === 0) {
    issues.push(
      issue(
        'error',
        'method_slots_missing',
        path,
        'At least one method slot is required.'
      )
    )
  }
  if (element.rules.examplesRequired && element.examples.length === 0) {
    issues.push(
      issue(
        'warning',
        'examples_missing',
        path,
        'Element definitions should include examples.'
      )
    )
  }
  if (!element.rules) {
    issues.push(
      issue(
        'error',
        'element_rules_missing',
        path,
        'Element method rules are required.'
      )
    )
  } else {
    if (typeof element.rules.examplesRequired !== 'boolean') {
      issues.push(
        issue(
          'error',
          'element_examples_rule_missing',
          path,
          'examplesRequired rule is required.'
        )
      )
    }
    if (typeof element.rules.minimumRequiredSlots !== 'number') {
      issues.push(
        issue(
          'error',
          'element_minimum_required_slots_missing',
          path,
          'minimumRequiredSlots rule is required.'
        )
      )
    }
    if (typeof element.rules.allowInference !== 'boolean') {
      issues.push(
        issue(
          'error',
          'element_inference_rule_missing',
          path,
          'allowInference rule is required.'
        )
      )
    }
    if (!element.rules.diagnostics?.wrongMood) {
      issues.push(
        issue(
          'error',
          'element_wrong_mood_diagnostic_missing',
          path,
          'wrongMood diagnostic is required.'
        )
      )
    }
    if (!element.rules.diagnostics?.insufficient) {
      issues.push(
        issue(
          'error',
          'element_insufficient_diagnostic_missing',
          path,
          'insufficient diagnostic is required.'
        )
      )
    }
  }

  for (const [index, slot] of element.methodSlots.entries()) {
    issues.push(...validateSlot(element, slot, index))
  }

  return issues
}

function validateRelationship(
  relationship: ElementRelationshipDefinition,
  index: number
): MethodSpecIssue[] {
  const path = `relationships.${index}`
  const issues: MethodSpecIssue[] = []

  if (!canonicalElementTypes.has(relationship.source)) {
    issues.push(
      issue(
        'error',
        'relationship_source_not_canonical',
        path,
        `${relationship.source} is not in the Skhema method vocabulary.`
      )
    )
  }
  if (!canonicalElementTypes.has(relationship.target)) {
    issues.push(
      issue(
        'error',
        'relationship_target_not_canonical',
        path,
        `${relationship.target} is not in the Skhema method vocabulary.`
      )
    )
  }
  if (!relationship.type) {
    issues.push(
      issue(
        'error',
        'relationship_type_missing',
        path,
        'Relationship type is required.'
      )
    )
  }
  if (!relationship.cardinality) {
    issues.push(
      issue(
        'error',
        'relationship_cardinality_missing',
        path,
        'Relationship cardinality is required.'
      )
    )
  }
  if (!relationship.evidence) {
    issues.push(
      issue(
        'error',
        'relationship_evidence_missing',
        path,
        'Relationship evidence is required.'
      )
    )
  }
  if (!Array.isArray(relationship.scope) || relationship.scope.length === 0) {
    issues.push(
      issue(
        'error',
        'relationship_scope_missing',
        path,
        'Relationship scope is required.'
      )
    )
  }
  if (
    !relationship.diagnostics ||
    typeof relationship.diagnostics !== 'object'
  ) {
    issues.push(
      issue(
        'error',
        'relationship_diagnostics_missing',
        path,
        'Relationship diagnostics are required.'
      )
    )
  }
  if (
    relationship.requiredForCompleteness &&
    !relationship.diagnostics.missing
  ) {
    issues.push(
      issue(
        'warning',
        'relationship_missing_diagnostic_absent',
        path,
        'Completeness relationships should provide a missing diagnostic.'
      )
    )
  }

  return issues
}

export function validateMethodSpec(): MethodSpecIssue[] {
  const issues: MethodSpecIssue[] = []
  const definedElementTypes = new Set(
    elementDefinitions.map((element) => element.type)
  )

  for (const element of Object.values(ELEMENT_TYPES)) {
    if (!definedElementTypes.has(element.value)) {
      issues.push(
        issue(
          'error',
          'canonical_element_missing',
          `elements.${element.value}`,
          `${element.value} is missing an element definition in @skhema/method.`
        )
      )
    }
  }

  for (const [component, schemaElements] of Object.entries(
    SKHEMA_MAPPING.elementFlow
  )) {
    for (const schemaElement of schemaElements) {
      const definition = elementDefinitions.find(
        (element) => element.type === schemaElement.value
      )
      if (definition && definition.component !== component) {
        issues.push(
          issue(
            'error',
            'component_assignment_mismatch',
            `elements.${definition.type}.component`,
            `${definition.type} should be assigned to ${component}.`
          )
        )
      }
    }
  }

  for (const element of elementDefinitions) {
    issues.push(...validateElementDefinition(element))
  }

  for (const [
    index,
    relationship,
  ] of elementRelationshipDefinitions.entries()) {
    issues.push(...validateRelationship(relationship, index))
  }

  return issues
}

export function assertValidMethodSpec(): void {
  const errors = validateMethodSpec().filter(
    (candidate) => candidate.severity === 'error'
  )
  if (errors.length === 0) return

  const summary = errors
    .map(
      (candidate) =>
        `${candidate.code} at ${candidate.path}: ${candidate.message}`
    )
    .join('\n')
  throw new Error(`Invalid @skhema/method specification:\n${summary}`)
}
