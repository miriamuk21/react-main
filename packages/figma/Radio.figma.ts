// url=<MOON_FIGMA>?node-id=39718-37664
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Radio.tsx
// component=Radio
import figma from 'figma'
const instance = figma.selectedInstance

const selected = instance.getEnum('Type', { Selected: true, 'Not-Selected': false })
const hasLabel = instance.getEnum('Label right', { True: true, False: false })
// "Custom colour" has a single value (False).

const labelLayer = instance.findText('Label')
const label = labelLayer.type === 'TEXT' && labelLayer.textContent ? labelLayer.textContent : 'Label'

export default {
  example: figma.code`<Radio name="group" value="option"${hasLabel ? figma.code` label="${label}"` : ''}${selected ? ' defaultChecked' : ''} />`,
  imports: ['import { Radio } from "@moondesignsystem/react"'],
  id: 'moon-radio',
  metadata: { nestable: true },
}
