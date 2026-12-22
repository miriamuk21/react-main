// url=<MOON_FIGMA>?node-id=39718-49250
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Textarea.tsx
// component=Textarea
import figma from 'figma'
const instance = figma.selectedInstance

// "Scaling" (resizable) is browser behaviour; "Button" has a single value (False).
const placeholderLayer = instance.findText('Label')
const placeholder = placeholderLayer.type === 'TEXT' && placeholderLayer.textContent ? placeholderLayer.textContent : 'Placeholder'

export default {
  example: figma.code`<Textarea placeholder="${placeholder}" />`,
  imports: ['import { Textarea } from "@moondesignsystem/react"'],
  id: 'moon-textarea',
  metadata: { nestable: true },
}
