// url=<MOON_FIGMA>?node-id=39718-37453
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/LinearProgress.tsx
// component=LinearProgress
import figma from 'figma'
const instance = figma.selectedInstance

// Figma's smallest size (6xs) has no code equivalent, so it maps to the smallest code size (5xs).
const size = instance.getEnum('Size', { '2xs': '2xs', '3xs': '3xs', '4xs': '4xs', '5xs': '5xs', '6xs': '5xs' })
// "pin" shows the value above the bar, which is what the label prop does.
const hasPin = instance.getEnum('pin', { true: true, false: false })
// "Variant" has a single value (Linear).

export default {
  example: figma.code`<LinearProgress value={60}${size === '2xs' ? '' : figma.code` size="${size}"`}${hasPin ? ' label="60%"' : ''} />`,
  imports: ['import { LinearProgress } from "@moondesignsystem/react"'],
  id: 'moon-linear-progress',
  metadata: { nestable: true },
}
