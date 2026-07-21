import {
  componentDefinitions,
  elementDefinitions,
  elementRelationshipDefinitions,
} from './definitions.js'
import type { ElementDefinition } from './types.js'
import type { ComponentValue, ElementValue } from './vocabulary/index.js'

const elementsByType = new Map<ElementValue, ElementDefinition>()
const canonicalElementTypes = new Set<ElementValue>()

for (const definition of elementDefinitions) {
  elementsByType.set(definition.type, definition)
  canonicalElementTypes.add(definition.type)
  for (const alias of definition.aliases ?? []) {
    elementsByType.set(alias as ElementValue, definition)
  }
}

export function listComponents() {
  return [...componentDefinitions]
}

export function listElements() {
  return [...elementDefinitions]
}

export function listElementRelationships() {
  return [...elementRelationshipDefinitions]
}

export function getElementDefinition(elementType: ElementValue | string) {
  return elementsByType.get(elementType as ElementValue) ?? null
}

export function isCanonicalElementType(elementType: ElementValue | string) {
  return canonicalElementTypes.has(elementType as ElementValue)
}

export function listElementsForComponent(component: ComponentValue) {
  return elementDefinitions.filter(
    (definition) => definition.component === component
  )
}

export function getRequiredMethodSlots(elementType: ElementValue | string) {
  return (
    getElementDefinition(elementType)?.methodSlots.filter(
      (slot) => slot.required
    ) ?? []
  )
}

export function getOptionalMethodSlots(elementType: ElementValue | string) {
  return (
    getElementDefinition(elementType)?.methodSlots.filter(
      (slot) => !slot.required
    ) ?? []
  )
}

export function getMethodSlotDefinition(
  elementType: ElementValue | string,
  slotId: string
) {
  return (
    getElementDefinition(elementType)?.methodSlots.find(
      (slot) => slot.id === slotId
    ) ?? null
  )
}

export function getElementRequiredSlotIds(elementType: ElementValue | string) {
  return getRequiredMethodSlots(elementType).map((slot) => slot.id)
}

export function getElementOptionalSlotIds(elementType: ElementValue | string) {
  return getOptionalMethodSlots(elementType).map((slot) => slot.id)
}

export function getElementSubstitutableSlotIds(
  elementType: ElementValue | string
) {
  return (
    getElementDefinition(elementType)
      ?.methodSlots.filter((slot) => slot.substitutable)
      .map((slot) => slot.id) ?? []
  )
}

export function getElementDiagnostics(elementType: ElementValue | string) {
  return getElementDefinition(elementType)?.rules.diagnostics ?? null
}

export function getValidRelationshipsForElement(
  elementType: ElementValue | string
) {
  const definition = getElementDefinition(elementType)
  if (!definition) return []
  return elementRelationshipDefinitions.filter(
    (relationship) =>
      relationship.source === definition.type ||
      relationship.target === definition.type
  )
}

export function getOutgoingRelationshipsForElement(
  elementType: ElementValue | string
) {
  const definition = getElementDefinition(elementType)
  if (!definition) return []
  return elementRelationshipDefinitions.filter(
    (relationship) => relationship.source === definition.type
  )
}

export function getIncomingRelationshipsForElement(
  elementType: ElementValue | string
) {
  const definition = getElementDefinition(elementType)
  if (!definition) return []
  return elementRelationshipDefinitions.filter(
    (relationship) => relationship.target === definition.type
  )
}

export function getUpstreamElementTypes(elementType: ElementValue | string) {
  return Array.from(
    new Set(
      getIncomingRelationshipsForElement(elementType).map(
        (relationship) => relationship.source
      )
    )
  )
}

export function getDownstreamElementTypes(elementType: ElementValue | string) {
  return Array.from(
    new Set(
      getOutgoingRelationshipsForElement(elementType).map(
        (relationship) => relationship.target
      )
    )
  )
}

export function getRelationshipDefinition(
  source: ElementValue | string,
  target: ElementValue | string,
  type?: string
) {
  const sourceDefinition = getElementDefinition(source)
  const targetDefinition = getElementDefinition(target)
  if (!sourceDefinition || !targetDefinition) return null

  return (
    elementRelationshipDefinitions.find(
      (relationship) =>
        relationship.source === sourceDefinition.type &&
        relationship.target === targetDefinition.type &&
        (!type || relationship.type === type)
    ) ?? null
  )
}

export function getCompletenessRelationships(
  elementType: ElementValue | string
) {
  const definition = getElementDefinition(elementType)
  if (!definition) return []
  return elementRelationshipDefinitions.filter(
    (relationship) =>
      relationship.requiredForCompleteness &&
      (relationship.source === definition.type ||
        relationship.target === definition.type)
  )
}
