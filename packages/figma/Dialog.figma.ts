// url=<MOON_FIGMA>?node-id=39718-34584
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Dialog.tsx
// component=Dialog
import figma from 'figma'
const instance = figma.selectedInstance

// The Figma "Modal" has a single variant. Its body is a "Placeholder" instance meant to be swapped for real content.
const placeholder = instance.findInstance('Placeholder')
let body
if (placeholder && placeholder.type === 'INSTANCE') {
  body = placeholder.executeTemplate().example
}

export default {
  example: figma.code`<Dialog>
  <Dialog.Trigger>
    <Button>Open</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      Title
      <Dialog.Close />
    </Dialog.Header>
    ${body}
  </Dialog.Content>
</Dialog>`,
  imports: ['import { Dialog, Button } from "@moondesignsystem/react"'],
  id: 'moon-dialog',
  metadata: { nestable: false },
}
