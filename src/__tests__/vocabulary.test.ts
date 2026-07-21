import { describe, expect, it } from 'vitest'

import {
  COMPONENT_CONTEXT_SOURCES,
  COMPONENT_TYPES,
  type ComponentValue,
  ELEMENT_TYPES,
  SKHEMA_MAPPING,
  findComponentByValue,
  findElementByValue,
  getAllComponentValues,
  getAllElementValues,
  getElementsForComponent,
  isValidComponentValue,
  isValidElementForComponent,
  isValidElementValue,
  isValidElementValueForComponent,
} from '../vocabulary/index.js'

describe('vocabulary invariants', () => {
  it('defines exactly 19 element types', () => {
    expect(Object.keys(ELEMENT_TYPES)).toHaveLength(19)
  })

  it('defines exactly 5 component types', () => {
    expect(Object.keys(COMPONENT_TYPES)).toHaveLength(5)
  })

  it('gives every element type a unique value, label, and acronym', () => {
    const elements = Object.values(ELEMENT_TYPES)
    expect(new Set(elements.map((e) => e.value)).size).toBe(elements.length)
    expect(new Set(elements.map((e) => e.label)).size).toBe(elements.length)
    expect(new Set(elements.map((e) => e.acronym)).size).toBe(elements.length)
  })

  it('gives every component type a unique value, label, and acronym', () => {
    const components = Object.values(COMPONENT_TYPES)
    expect(new Set(components.map((c) => c.value)).size).toBe(components.length)
    expect(new Set(components.map((c) => c.label)).size).toBe(components.length)
    expect(new Set(components.map((c) => c.acronym)).size).toBe(
      components.length
    )
  })

  it('orders every component exactly once in the component flow', () => {
    const flowValues = SKHEMA_MAPPING.componentFlow.map((c) => c.value)
    expect(flowValues).toHaveLength(Object.keys(COMPONENT_TYPES).length)
    expect(new Set(flowValues).size).toBe(flowValues.length)
  })

  it('assigns every element type to exactly one component', () => {
    const assigned = Object.values(SKHEMA_MAPPING.elementFlow).flat()
    expect(assigned).toHaveLength(Object.keys(ELEMENT_TYPES).length)
    expect(new Set(assigned.map((e) => e.value)).size).toBe(assigned.length)
  })

  it('maps every component to at least one element type', () => {
    for (const component of getAllComponentValues()) {
      expect(getElementsForComponent(component).length).toBeGreaterThan(0)
    }
  })

  it('declares context sources for every component, drawn from earlier components', () => {
    const flowValues = SKHEMA_MAPPING.componentFlow.map((c) => c.value)
    for (const component of getAllComponentValues()) {
      const sources = COMPONENT_CONTEXT_SOURCES[component]
      expect(sources).toBeDefined()
      for (const source of sources) {
        expect(flowValues.indexOf(source)).toBeLessThan(
          flowValues.indexOf(component)
        )
      }
    }
  })

  it('resolves lookups and validators consistently', () => {
    for (const value of getAllElementValues()) {
      expect(isValidElementValue(value)).toBe(true)
      expect(findElementByValue(value)?.value).toBe(value)
    }
    for (const value of getAllComponentValues()) {
      expect(isValidComponentValue(value)).toBe(true)
      expect(findComponentByValue(value)?.value).toBe(value)
    }
    expect(isValidElementValue('not_a_type')).toBe(false)
    expect(isValidComponentValue('not_a_type')).toBe(false)
  })

  it('validates element-to-component assignment by value, mirroring the type-based check', () => {
    for (const [componentValue, elements] of Object.entries(
      SKHEMA_MAPPING.elementFlow
    )) {
      const component = componentValue as ComponentValue
      for (const element of elements) {
        expect(isValidElementForComponent(element, component)).toBe(true)
        expect(isValidElementValueForComponent(element.value, component)).toBe(
          true
        )
      }
    }

    // An element assigned to a different component is rejected.
    expect(
      isValidElementValueForComponent(
        ELEMENT_TYPES.KEY_CHALLENGE.value,
        COMPONENT_TYPES.METHOD.value
      )
    ).toBe(false)

    // An unknown value is rejected.
    expect(
      isValidElementValueForComponent(
        'not_a_type',
        COMPONENT_TYPES.DIAGNOSIS.value
      )
    ).toBe(false)
  })
})
