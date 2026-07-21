import { describe, expect, it } from 'vitest'

import { componentDefinitions, elementDefinitions } from '../definitions.js'
import {
  componentDisplay,
  elementDisplay,
  getComponentDisplay,
  getElementDisplay,
} from '../display/index.js'
import { COMPONENT_TYPES, ELEMENT_TYPES } from '../vocabulary/index.js'

describe('method display projection', () => {
  it('exposes all 19 element types and 5 component types', () => {
    expect(elementDisplay).toHaveLength(Object.keys(ELEMENT_TYPES).length)
    expect(elementDisplay).toHaveLength(19)
    expect(componentDisplay).toHaveLength(Object.keys(COMPONENT_TYPES).length)
    expect(componentDisplay).toHaveLength(5)
  })

  it('covers exactly the canonical element and component values', () => {
    expect(new Set(elementDisplay.map((e) => e.type))).toEqual(
      new Set(Object.values(ELEMENT_TYPES).map((e) => e.value))
    )
    expect(new Set(componentDisplay.map((c) => c.type))).toEqual(
      new Set(Object.values(COMPONENT_TYPES).map((c) => c.value))
    )
  })

  it('matches the full element definitions field-for-field', () => {
    for (const definition of elementDefinitions) {
      const display = getElementDisplay(definition.type)
      expect(display, `missing display for ${definition.type}`).toBeDefined()
      expect(display!.label).toBe(definition.label)
      expect(display!.acronym).toBe(definition.acronym)
      expect(display!.component).toBe(definition.component)
      expect(display!.position).toBe(definition.position)
      expect(display!.examples).toEqual(definition.examples)
      // The canonical one-line description is the promoted `insufficient`
      // diagnostic — the two must stay in lockstep from the shared source.
      expect(display!.description).toBe(
        definition.rules.diagnostics.insufficient
      )
    }
  })

  it('matches the full component definitions on shared fields', () => {
    for (const definition of componentDefinitions) {
      const display = getComponentDisplay(definition.type)
      expect(display, `missing display for ${definition.type}`).toBeDefined()
      expect(display!.label).toBe(definition.label)
      expect(display!.acronym).toBe(definition.acronym)
      expect(display!.position).toBe(definition.position)
    }
  })

  it('gives every element a non-empty description and at least one example', () => {
    for (const element of elementDisplay) {
      expect(element.description.length).toBeGreaterThan(0)
      expect(element.examples.length).toBeGreaterThan(0)
    }
  })

  it('gives every component a non-empty description', () => {
    for (const component of componentDisplay) {
      expect(component.description.length).toBeGreaterThan(0)
    }
  })

  it('orders element display records by canonical position', () => {
    const positions = elementDisplay.map((e) => e.position)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })
})
