// url=<MOON_FIGMA>?node-id=39718-21602
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const state = instance.getEnum('Variant', { 'Not-selected': 'off', Selected: 'on', Partial: 'partial' })
const hasLabel = instance.getEnum('Label', { True: true, False: false })
// "Type" (Fill / Stroke) is set by the Moon theme, not by a prop.

const labelLayer = instance.findText('Label')
const label = labelLayer.type === 'TEXT' && labelLayer.textContent ? labelLayer.textContent : 'Label'

const labelProp = hasLabel ? figma.code` label="${label}"` : ''
let stateProp = ''
if (state === 'on') stateProp = ' defaultChecked'
// React has no indeterminate attribute: set it on the DOM node.
if (state === 'partial') stateProp = ' ref={(el) => { if (el) el.indeterminate = true }}'

export default {
  example: figma.code`<Checkbox${labelProp}${stateProp} />`,
  imports: ['import { Checkbox } from "@moondesignsystem/react"'],
  id: 'moon-checkbox',
  metadata: { nestable: true },
}
