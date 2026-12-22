// url=<MOON_FIGMA>?node-id=39718-37437
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/CircularProgress.tsx
// component=CircularProgress
import figma from 'figma'
const instance = figma.selectedInstance

// Figma's sizes run 2xs–lg; the code supports xs–2xl, so 2xs maps to the smallest code size (xs).
const size = instance.getEnum('Property 1', { '2xs': 'xs', xs: 'xs', sm: 'sm', md: 'md', lg: 'lg' })
// "Property 2" (Circular), "Property 3" and "Property 4" have a single value each.

export default {
  example: figma.code`<CircularProgress${size === 'md' ? '' : figma.code` size="${size}"`} value={60} />`,
  imports: ['import { CircularProgress } from "@moondesignsystem/react"'],
  id: 'moon-circular-progress',
  metadata: { nestable: true },
}
