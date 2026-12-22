// url=<MOON_FIGMA>?node-id=39718-27742
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Loader.tsx
// component=Loader
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { '2xs': '2xs', xs: 'xs', sm: 'sm', md: 'md', lg: 'lg' })

export default {
  example: figma.code`<Loader${size === 'md' ? '' : figma.code` size="${size}"`} />`,
  imports: ['import { Loader } from "@moondesignsystem/react"'],
  id: 'moon-loader',
  metadata: { nestable: true },
}
