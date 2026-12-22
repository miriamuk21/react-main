// url=<MOON_FIGMA>?node-id=39718-53477
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Tooltip.tsx
// component=Tooltip
import figma from 'figma'
const instance = figma.selectedInstance

const hasPointer = instance.getEnum('Pointer', { True: true, False: false })
// The arrow points at the trigger, so its side gives the tooltip's position.
const position = instance.getEnum('Pointer position', {
  'Arrow Bottom Left': 'top',
  'Arrow Bottom Middle': 'top',
  'Arrow Bottom Right': 'top',
  'Arrow Top Left': 'bottom',
  'Arrow Top Middle': 'bottom',
  'Arrow Top Right': 'bottom',
  'Arrow Left': 'end',
  'Arrow Right': 'start',
  'No arrow': 'top',
})

const textLayer = instance.findText('Tooltip Text')
const content = textLayer.type === 'TEXT' && textLayer.textContent ? textLayer.textContent : 'Tooltip'

export default {
  example: figma.code`<Tooltip${position === 'top' ? '' : figma.code` position="${position}"`}${hasPointer ? ' hasPointer' : ''}>
  <Tooltip.Trigger>
    <Button>Hover me</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>${content}</Tooltip.Content>
</Tooltip>`,
  imports: ['import { Button, Tooltip } from "@moondesignsystem/react"'],
  id: 'moon-tooltip',
  metadata: { nestable: false },
}
