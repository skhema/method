import { COMPONENT_TYPES, ComponentType, ComponentValue } from './components.js'
import { ELEMENT_TYPES, ElementType, ElementValue } from './elements.js'

export const SKHEMA_MAPPING = {
  componentFlow: [
    COMPONENT_TYPES.DIAGNOSIS,
    COMPONENT_TYPES.METHOD,
    COMPONENT_TYPES.INITIATIVES,
    COMPONENT_TYPES.MEASURES,
    COMPONENT_TYPES.SUPPORT,
  ] as const,

  elementFlow: {
    [COMPONENT_TYPES.DIAGNOSIS.value]: [
      ELEMENT_TYPES.KEY_CHALLENGE,
      ELEMENT_TYPES.SUPPORTING_FACT,
      ELEMENT_TYPES.IMPACT,
    ],
    [COMPONENT_TYPES.METHOD.value]: [
      ELEMENT_TYPES.GUIDING_POLICY,
      ELEMENT_TYPES.COMPETITOR_MOVE,
      ELEMENT_TYPES.SCOPE,
      ELEMENT_TYPES.CONSTRAINT,
    ],
    [COMPONENT_TYPES.INITIATIVES.value]: [
      ELEMENT_TYPES.SOLUTION,
      ELEMENT_TYPES.ASSUMPTION_HYPOTHESIS,
      ELEMENT_TYPES.EXPERIMENT,
      ELEMENT_TYPES.ACTION,
      ELEMENT_TYPES.ESTIMATE,
      ELEMENT_TYPES.INVESTMENT,
    ],
    [COMPONENT_TYPES.MEASURES.value]: [
      ELEMENT_TYPES.BASELINE,
      ELEMENT_TYPES.OUTCOME,
      ELEMENT_TYPES.PERFORMANCE_VARIABLE,
    ],
    [COMPONENT_TYPES.SUPPORT.value]: [
      ELEMENT_TYPES.CAPABILITY,
      ELEMENT_TYPES.SYSTEM,
      ELEMENT_TYPES.PRINCIPLE,
    ],
  } as const,
} as const

export type ComponentFlow = typeof SKHEMA_MAPPING.componentFlow

export type ElementFlow = typeof SKHEMA_MAPPING.elementFlow

export type ElementsForComponent<T extends ComponentValue> =
  T extends keyof typeof SKHEMA_MAPPING.elementFlow
    ? (typeof SKHEMA_MAPPING.elementFlow)[T][number]
    : never

/**
 * Defines which component types each type can link to for decision context.
 * This represents the upstream dependencies in the challenge-based strategy chain.
 * Diagnosis is always the root (no upstream context).
 */
export const COMPONENT_CONTEXT_SOURCES = {
  [COMPONENT_TYPES.DIAGNOSIS.value]: [],
  [COMPONENT_TYPES.METHOD.value]: [COMPONENT_TYPES.DIAGNOSIS.value],
  [COMPONENT_TYPES.INITIATIVES.value]: [
    COMPONENT_TYPES.DIAGNOSIS.value,
    COMPONENT_TYPES.METHOD.value,
  ],
  [COMPONENT_TYPES.MEASURES.value]: [
    COMPONENT_TYPES.DIAGNOSIS.value,
    COMPONENT_TYPES.METHOD.value,
    COMPONENT_TYPES.INITIATIVES.value,
  ],
  [COMPONENT_TYPES.SUPPORT.value]: [
    COMPONENT_TYPES.DIAGNOSIS.value,
    COMPONENT_TYPES.METHOD.value,
    COMPONENT_TYPES.INITIATIVES.value,
  ],
} as const satisfies Record<ComponentValue, readonly ComponentValue[]>

export type ComponentContextSources = typeof COMPONENT_CONTEXT_SOURCES

export function getContextSourcesForComponent(
  componentValue: ComponentValue
): readonly ComponentValue[] {
  return COMPONENT_CONTEXT_SOURCES[componentValue] ?? []
}

export function canLinkToComponentType(
  sourceComponentType: ComponentValue,
  targetComponentType: ComponentValue
): boolean {
  const sources = getContextSourcesForComponent(sourceComponentType)
  return sources.includes(targetComponentType)
}

export function getElementsForComponent(
  componentValue: ComponentValue
): readonly ElementType[] {
  return SKHEMA_MAPPING.elementFlow[
    componentValue as keyof typeof SKHEMA_MAPPING.elementFlow
  ]
}

export function isValidElementForComponent(
  element: ElementType,
  componentValue: ComponentValue
): boolean {
  const validElements = getElementsForComponent(componentValue)
  return validElements.includes(element)
}

/**
 * Value-based counterpart to {@link isValidElementForComponent}: accepts an
 * element in its string value form (as callers persist and pass it) rather than
 * the resolved {@link ElementType} object, and reports whether that element is
 * assigned to the given component in the vocabulary.
 */
export function isValidElementValueForComponent(
  elementValue: string,
  componentValue: ComponentValue
): boolean {
  const validElements = getElementsForComponent(componentValue)
  return validElements.some((element) => element.value === elementValue)
}

export function findComponentByValue(
  value: ComponentValue
): ComponentType | undefined {
  return Object.values(COMPONENT_TYPES).find(
    (component) => component.value === value
  )
}

export function findElementByValue(
  value: ElementValue
): ElementType | undefined {
  return Object.values(ELEMENT_TYPES).find((element) => element.value === value)
}
