import {
  COMPONENT_TYPES,
  ComponentAcronym,
  ComponentLabel,
  ComponentValue,
} from './components.js'
import {
  ELEMENT_TYPES,
  ElementAcronym,
  ElementLabel,
  ElementValue,
} from './elements.js'

// Component utilities
export function getAllComponentValues(): ComponentValue[] {
  return Object.values(COMPONENT_TYPES).map((component) => component.value)
}

export function getAllComponentLabels(): ComponentLabel[] {
  return Object.values(COMPONENT_TYPES).map((component) => component.label)
}

export function getAllComponentAcronyms(): ComponentAcronym[] {
  return Object.values(COMPONENT_TYPES).map((component) => component.acronym)
}

// Element utilities
export function getAllElementValues(): ElementValue[] {
  return Object.values(ELEMENT_TYPES).map((element) => element.value)
}

export function getAllElementLabels(): ElementLabel[] {
  return Object.values(ELEMENT_TYPES).map((element) => element.label)
}

export function getAllElementAcronyms(): ElementAcronym[] {
  return Object.values(ELEMENT_TYPES).map((element) => element.acronym)
}

// Validation utilities
export function isValidComponentValue(value: string): value is ComponentValue {
  return getAllComponentValues().includes(value as ComponentValue)
}

export function isValidElementValue(value: string): value is ElementValue {
  return getAllElementValues().includes(value as ElementValue)
}

// Conversion utilities
export function componentValueToLabel(value: ComponentValue): ComponentLabel {
  const component = Object.values(COMPONENT_TYPES).find(
    (c) => c.value === value
  )
  if (!component) throw new Error(`Invalid component value: ${value}`)
  return component.label
}

export function componentValueToAcronym(
  value: ComponentValue
): ComponentAcronym {
  const component = Object.values(COMPONENT_TYPES).find(
    (c) => c.value === value
  )
  if (!component) throw new Error(`Invalid component value: ${value}`)
  return component.acronym
}

export function elementValueToLabel(value: ElementValue): ElementLabel {
  const element = Object.values(ELEMENT_TYPES).find((e) => e.value === value)
  if (!element) throw new Error(`Invalid element value: ${value}`)
  return element.label
}

export function elementValueToAcronym(value: ElementValue): ElementAcronym {
  const element = Object.values(ELEMENT_TYPES).find((e) => e.value === value)
  if (!element) throw new Error(`Invalid element value: ${value}`)
  return element.acronym
}
