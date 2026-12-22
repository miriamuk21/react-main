// url=<MOON_FIGMA>?node-id=39718-52808
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/FormGroup.tsx
// component=FormGroup
import figma from 'figma'
const instance = figma.selectedInstance

// Figma "Text input group": two stacked fields that share one error state.
const error = instance.getEnum('State', { Default: false, Active: false, Error: true })
const withSelect = instance.getEnum('Select', { True: true, False: false })
// "Direction" (Vertical / Horizontal) is layout only: arrange the fields with your own CSS.
// "Nr of fields" has a single value (2).

const placeholders = instance
  .findLayers((node) => node.name === 'Placeholder', { traverseInstances: true })
  .map((node) => (node.type === 'TEXT' && node.textContent ? node.textContent : 'Placeholder'))
const first = placeholders[0] || 'Username'
const second = placeholders[1] || 'Password'
const err = error ? ' error' : ''

export default {
  example: figma.code`<FormGroup${err}>
  <Input placeholder="${first}"${err} />
  ${withSelect
    ? figma.code`<Select${err}>
    <Select.Option value="">${second}</Select.Option>
  </Select>`
    : figma.code`<Input placeholder="${second}"${err} />`}
</FormGroup>`,
  imports: [
    'import { FormGroup, Input } from "@moondesignsystem/react"',
    ...(withSelect ? ['import { Select } from "@moondesignsystem/react"'] : []),
  ],
  id: 'moon-form-group',
  metadata: { nestable: false },
}
