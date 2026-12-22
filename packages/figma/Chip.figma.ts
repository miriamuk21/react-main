// url=<MOON_FIGMA>?node-id=39718-21856
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Chip.tsx
// component=Chip
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Chip text input')
const size = instance.getEnum('Size', { md: 'md', sm: 'sm' })
const showText = instance.getEnum('Text', { True: true, False: false })
const hasLeading = instance.getEnum('Leading element', { True: true, False: false })
const hasTrailing = instance.getEnum('Trailing element', { True: true, False: false })

// Leading / trailing elements are nested icon instances with no component property.
const icons = instance.findLayers((node) => node.type === 'INSTANCE')
let leading
let trailing
if (hasLeading && icons[0] && icons[0].type === 'INSTANCE') {
  leading = icons[0].executeTemplate().example
}
const trailingLayer = hasLeading ? icons[1] : icons[0]
if (hasTrailing && trailingLayer && trailingLayer.type === 'INSTANCE') {
  trailing = trailingLayer.executeTemplate().example
}

export default {
  example: figma.code`<Chip${size === 'md' ? '' : figma.code` size="${size}"`}>
  ${leading}${showText ? label : ''}${trailing}
</Chip>`,
  imports: ['import { Chip } from "@moondesignsystem/react"'],
  id: 'moon-chip',
  metadata: { nestable: true },
}
