// url=<MOON_FIGMA>?node-id=39718-48644
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Tag.tsx
// component=Tag
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { xs: 'xs', '2xs': '2xs' })
const icon = instance.getEnum('Icon', { Left: 'start', Right: 'end', Both: 'both', None: 'none' })
// "uppercase" is a text style: the Moon tag CSS sets the casing.

const labelLayer = instance.findText('Label text')
const label = labelLayer.type === 'TEXT' && labelLayer.textContent ? labelLayer.textContent : 'Label'

// Icons are nested instances with no component property.
const icons = icon === 'none' ? [] : instance.findLayers((node) => node.type === 'INSTANCE')
let start
let end
if ((icon === 'start' || icon === 'both') && icons[0] && icons[0].type === 'INSTANCE') {
  start = icons[0].executeTemplate().example
}
const endLayer = icon === 'both' ? icons[1] : icons[0]
if ((icon === 'end' || icon === 'both') && endLayer && endLayer.type === 'INSTANCE') {
  end = endLayer.executeTemplate().example
}

export default {
  example: figma.code`<Tag${size === 'xs' ? '' : figma.code` size="${size}"`}>${start}${label}${end}</Tag>`,
  imports: ['import { Tag } from "@moondesignsystem/react"'],
  id: 'moon-tag',
  metadata: { nestable: true },
}
