// url=<MOON_FIGMA>?node-id=39718-51227
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Input.tsx
// component=Input
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { Text: 'text', Number: 'number', Password: 'password', Search: 'search' })
const size = instance.getEnum('Size', { xl: 'xl', lg: 'lg', md: 'md', sm: 'sm' })
const error = instance.getEnum('State', { Default: false, Active: false, Error: true })
const hasLabel = instance.getEnum('Input Label', { True: true, False: false })
const hasHint = instance.getBoolean('Helper text')
const hint = instance.getString('Text')
// "Active" is the focus state. "Floating label", "Leading icon" and "Trailing icon" have no Input prop.

const text = (layer: string, fallback: string) => {
  const node = instance.findText(layer)
  return node.type === 'TEXT' && node.textContent ? node.textContent : fallback
}
const label = text('Label', 'Label')
const placeholder = text('Placeholder', 'Placeholder')

const input = figma.code`<Input id="input" type="${type}"${size === 'md' ? '' : figma.code` size="${size}"`} placeholder="${placeholder}"${error ? ' error' : ''} />`

export default {
  example:
    hasLabel || hasHint
      ? figma.code`<FormGroup${error ? ' error' : ''}>${hasLabel ? figma.code`
  <FormGroup.Label htmlFor="input">${label}</FormGroup.Label>` : ''}
  ${input}${hasHint ? figma.code`
  <FormGroup.Hint>${hint}</FormGroup.Hint>` : ''}
</FormGroup>`
      : input,
  imports: [
    'import { Input } from "@moondesignsystem/react"',
    ...(hasLabel || hasHint ? ['import { FormGroup } from "@moondesignsystem/react"'] : []),
  ],
  id: 'moon-input',
  metadata: { nestable: true },
}
