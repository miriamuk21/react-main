// url=<MOON_FIGMA>?node-id=39718-20333
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/BottomSheet.tsx
// component=BottomSheet
import figma from 'figma'
const instance = figma.selectedInstance

const hasHandle = instance.getEnum('Drag handle', { True: true, False: false })

// The sheet body is a "Placeholder" instance meant to be swapped for real content.
const content = instance.findInstance('Placeholder')
let body
if (content && content.type === 'INSTANCE') {
  body = content.executeTemplate().example
}

export default {
  example: figma.code`<BottomSheet${hasHandle ? ' hasHandle' : ''}>
  <BottomSheet.Trigger>
    <Button>Open</Button>
  </BottomSheet.Trigger>
  <BottomSheet.Content>
    <BottomSheet.Header>
      Title
      <BottomSheet.Close />
    </BottomSheet.Header>
    ${body}
  </BottomSheet.Content>
</BottomSheet>`,
  imports: ['import { BottomSheet, Button } from "@moondesignsystem/react"'],
  id: 'moon-bottom-sheet',
  metadata: { nestable: false },
}
