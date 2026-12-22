// url=<MOON_FIGMA>?node-id=39718-40574
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Select.tsx
// component=Select
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { xl: 'xl', lg: 'lg', md: 'md', sm: 'sm' })
const hasLabel = instance.getEnum('Input Label', { True: true, False: false })
const hasHint = instance.getBoolean('Helper text')
const hint = instance.getString('Text')
// "Floating label", "Leading icon" and "Counter" have no Select prop.

const text = (layer: string, fallback: string) => {
  const node = instance.findText(layer)
  return node.type === 'TEXT' && node.textContent ? node.textContent : fallback
}
const label = text('Label', 'Label')
const placeholder = text('Placeholder', 'Select one')

const select = figma.code`<Select${size === 'md' ? '' : figma.code` size="${size}"`} id="select">
    <Select.Option value="">${placeholder}</Select.Option>
    <Select.Option value="1">Option 1</Select.Option>
  </Select>`

export default {
  example:
    hasLabel || hasHint
      ? figma.code`<FormGroup>${hasLabel ? figma.code`
  <FormGroup.Label htmlFor="select">${label}</FormGroup.Label>` : ''}
  ${select}${hasHint ? figma.code`
  <FormGroup.Hint>${hint}</FormGroup.Hint>` : ''}
</FormGroup>`
      : select,
  imports: [
    'import { Select } from "@moondesignsystem/react"',
    ...(hasLabel || hasHint ? ['import { FormGroup } from "@moondesignsystem/react"'] : []),
  ],
  id: 'moon-select',
  metadata: { nestable: true },
}
