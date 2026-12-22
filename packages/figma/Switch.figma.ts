// url=<MOON_FIGMA>?node-id=39718-42489
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('State', { On: 'true', Off: 'false' })
const size = instance.getEnum('Size', { sm: 'sm', xs: 'xs', '2xs': '2xs' })
// "Icon" and "Custom colour" are styling options with no Switch prop.

export default {
  example: figma.code`<Switch checked={${checked}} onChange={toggle}${size === 'sm' ? '' : figma.code` size="${size}"`} />`,
  imports: ['import { Switch } from "@moondesignsystem/react"'],
  id: 'moon-switch',
  metadata: { nestable: true },
}
