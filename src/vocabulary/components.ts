export const COMPONENT_TYPES = {
  DIAGNOSIS: {
    value: 'diagnosis',
    label: 'Diagnosis',
    acronym: 'BD',
  },
  METHOD: {
    value: 'method',
    label: 'Method & Positioning',
    acronym: 'MP',
  },
  INITIATIVES: {
    value: 'initiatives',
    label: 'Portfolio of Initiatives',
    acronym: 'PI',
  },
  MEASURES: {
    value: 'measures',
    label: 'Measures',
    acronym: 'M',
  },
  SUPPORT: {
    value: 'support',
    label: 'Support Structures',
    acronym: 'SS',
  },
} as const

export type ComponentType =
  (typeof COMPONENT_TYPES)[keyof typeof COMPONENT_TYPES]

export type ComponentTypeKey = keyof typeof COMPONENT_TYPES

export type ComponentValue = ComponentType['value']

export type ComponentLabel = ComponentType['label']

export type ComponentAcronym = ComponentType['acronym']
