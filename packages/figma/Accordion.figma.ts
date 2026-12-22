// url=<MOON_FIGMA>?node-id=39718-2383
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Accordion.tsx
// component=Accordion
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { xl: 'xl', lg: 'lg', md: 'md', sm: 'sm' })
const expanded = instance.getEnum('Expanded', { True: true, False: false })
const hasToggle = instance.getEnum('Expand icon', { True: true, False: false })
// "Leading element" (Icon / True / False) is decorative content inside the header: add it as a child of Accordion.Header.

const titleLayer = instance.findText('Accordion title')
const title = titleLayer.type === 'TEXT' && titleLayer.textContent ? titleLayer.textContent : 'Accordion title'

export default {
  example: figma.code`<Accordion${size === 'md' ? '' : figma.code` size="${size}"`}>
  <Accordion.Item${expanded ? ' initiallyOpen' : ''}>
    <Accordion.Header>
      ${title}${hasToggle ? figma.code`
      <Accordion.Toggle />` : ''}
    </Accordion.Header>
    <Accordion.Content>Content</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
  imports: ['import { Accordion } from "@moondesignsystem/react"'],
  id: 'moon-accordion',
  metadata: { nestable: false },
}
