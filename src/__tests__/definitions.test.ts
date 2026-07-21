import { describe, expect, it } from 'vitest'

import { elementDefinitions } from '../definitions.js'
import {
  getElementDefinition,
  getRequiredMethodSlots,
  listComponents,
  listElementRelationships,
  listElements,
} from '../registry.js'
import { assertValidMethodSpec, validateMethodSpec } from '../validate.js'
import { ELEMENT_TYPES } from '../vocabulary/index.js'

describe('method definitions', () => {
  it('defines every canonical element type', () => {
    const defined = new Set(listElements().map((element) => element.type))
    for (const element of Object.values(ELEMENT_TYPES)) {
      expect(defined.has(element.value)).toBe(true)
    }
  })

  it('lists all five components in flow order', () => {
    expect(listComponents().map((component) => component.position)).toEqual([
      1, 2, 3, 4, 5,
    ])
  })

  it('resolves canonical values and documented aliases to the same definition', () => {
    expect(getElementDefinition('impact')).toBe(
      getElementDefinition('associated_impact')
    )
    expect(getElementDefinition('solution')).toBe(
      getElementDefinition('solution_alternative')
    )
  })

  it('gives every element definition at least one required method slot or an explicit rule floor', () => {
    for (const element of elementDefinitions) {
      const required = getRequiredMethodSlots(element.type)
      expect(
        required.length > 0 || element.rules.minimumRequiredSlots >= 0
      ).toBe(true)
    }
  })

  it('declares relationships only between canonical element types', () => {
    const canonical = new Set(
      Object.values(ELEMENT_TYPES).map((element) => element.value)
    )
    for (const relationship of listElementRelationships()) {
      expect(canonical.has(relationship.source)).toBe(true)
      expect(canonical.has(relationship.target)).toBe(true)
    }
  })

  it('passes structural validation with zero errors', () => {
    const errors = validateMethodSpec().filter(
      (candidate) => candidate.severity === 'error'
    )
    expect(errors).toEqual([])
    expect(() => assertValidMethodSpec()).not.toThrow()
  })
})
