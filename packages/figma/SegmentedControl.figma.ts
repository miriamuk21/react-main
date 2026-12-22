// url=<MOON_FIGMA>?node-id=39718-38647
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/SegmentedControl.tsx
// component=SegmentedControl
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { md: 'md', sm: 'sm' })
const count = instance.getEnum('Items', { '2': 2, '3': 3, '4': 4 })
// "Icon" (True / False): SegmentedControl.Item takes free children, so add an icon there if needed.

// Segment labels are plain strings from the nested tabs, so joining them is safe.
const labels = instance
  .findLayers((node) => node.name === 'Tab text', { traverseInstances: true })
  .map((node) => (node.type === 'TEXT' && node.textContent ? node.textContent : 'Label'))
const items = Array.from({ length: count || 2 }, (_, i) => `  <SegmentedControl.Item index={${i}}>${labels[i] || 'Label'}</SegmentedControl.Item>`).join('\n')

export default {
  example: figma.code`<SegmentedControl${size === 'md' ? '' : figma.code` size="${size}"`} activeIndex={active} setActiveIndex={setActive}>
${items}
</SegmentedControl>`,
  imports: ['import { SegmentedControl } from "@moondesignsystem/react"'],
  id: 'moon-segmented-control',
  metadata: { nestable: true },
}
