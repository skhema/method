import {
  SKHEMA_MAPPING,
  type ComponentValue,
  type ElementValue,
} from '../vocabulary/index.js'
import { COMPONENT_DISPLAY_SOURCE, ELEMENT_DISPLAY_SOURCE } from './source.js'

/**
 * `@skhema/method/display` — the display-only projection of the Skhema method.
 *
 * This entry exposes just what a UI needs to present the vocabulary (labels,
 * acronyms, positions, component mapping, a one-line description, and examples)
 * and nothing else. It is built at module-load time from light sources only —
 * the canonical vocabulary, the component/element flow, and the shared display
 * source — so importing it does NOT pull method slots, structural rules,
 * validators, or relationship data into a consumer bundle. Reach for the root
 * `@skhema/method` entry when you need the full method definitions.
 */

export interface ElementDisplay {
  /** Canonical element value, e.g. `key_challenge`. */
  type: ElementValue
  /** Human-readable label, e.g. `Key Challenge`. */
  label: string
  /** Three-letter acronym, e.g. `CHL`. */
  acronym: string
  /** The component this element belongs to. */
  component: ComponentValue
  /** Canonical ordering key (component position * 100 + index within component). */
  position: number
  /** Canonical one-line statement of what the element must express. */
  description: string
  /**
   * Plain-language one-liner for a reader naive to the Skhema vocabulary
   * (reviewer-orientation register; ratified 2026-08-04).
   */
  gloss: string
  /** Canonical example phrasings, in presentation order. */
  examples: string[]
}

export interface ComponentDisplay {
  /** Canonical component value, e.g. `diagnosis`. */
  type: ComponentValue
  /** Human-readable label, e.g. `Diagnosis`. */
  label: string
  /** Short acronym, e.g. `BD`. */
  acronym: string
  /** Canonical component position, 1-based, in method flow order. */
  position: number
  /** Canonical one-line statement of what the component captures. */
  description: string
}

function buildComponentDisplay(): ComponentDisplay[] {
  return SKHEMA_MAPPING.componentFlow.map((component, index) => ({
    type: component.value,
    label: component.label,
    acronym: component.acronym,
    position: index + 1,
    description: COMPONENT_DISPLAY_SOURCE[component.value].description,
  }))
}

function buildElementDisplay(): ElementDisplay[] {
  const records: ElementDisplay[] = []
  SKHEMA_MAPPING.componentFlow.forEach((component, componentIndex) => {
    const componentPosition = componentIndex + 1
    const elements = SKHEMA_MAPPING.elementFlow[component.value]
    elements.forEach((element, elementIndex) => {
      const source = ELEMENT_DISPLAY_SOURCE[element.value]
      records.push({
        type: element.value,
        label: element.label,
        acronym: element.acronym,
        component: component.value,
        position: componentPosition * 100 + elementIndex,
        description: source.description,
        gloss: source.gloss,
        examples: source.examples,
      })
    })
  })
  return records
}

/** Every component type in canonical flow order, display fields only. */
export const componentDisplay: ComponentDisplay[] = buildComponentDisplay()

/** Every element type in canonical order, display fields only. */
export const elementDisplay: ElementDisplay[] = buildElementDisplay()

const componentDisplayByType = new Map(
  componentDisplay.map((component) => [component.type, component])
)

const elementDisplayByType = new Map(
  elementDisplay.map((element) => [element.type, element])
)

/** Look up a single component's display record by value. */
export function getComponentDisplay(
  type: ComponentValue | string
): ComponentDisplay | undefined {
  return componentDisplayByType.get(type as ComponentValue)
}

/** Look up a single element's display record by value. */
export function getElementDisplay(
  type: ElementValue | string
): ElementDisplay | undefined {
  return elementDisplayByType.get(type as ElementValue)
}

/** Element display records that belong to the given component, in order. */
export function getElementDisplayForComponent(
  component: ComponentValue | string
): ElementDisplay[] {
  return elementDisplay.filter((element) => element.component === component)
}
