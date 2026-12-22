// url=<MOON_FIGMA>?node-id=39718-25344
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Drawer.tsx
// component=Drawer
import figma from 'figma'
const instance = figma.selectedInstance

// The Figma "Drawer" has a single variant. Its body is a "Placeholder" instance meant to be swapped for real content.
const placeholder = instance.findInstance('Placeholder')
let body
if (placeholder && placeholder.type === 'INSTANCE') {
  body = placeholder.executeTemplate().example
}

export default {
  example: figma.code`<Drawer>
  <Drawer.Trigger>
    <Button>Open</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      Title
      <Drawer.Close />
    </Drawer.Header>
    ${body}
  </Drawer.Content>
</Drawer>`,
  imports: ['import { Drawer, Button } from "@moondesignsystem/react"'],
  id: 'moon-drawer',
  metadata: { nestable: false },
}
