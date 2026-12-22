// url=<MOON_FIGMA>?node-id=39718-42016
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Snackbar.tsx
// component=Snackbar
import figma from 'figma'
const instance = figma.selectedInstance

const hasClose = instance.getEnum('Close', { True: true, False: false })
// "Leading icon" and "Line lenght" (Single / Multi) follow the content: Snackbar has no props for them.

const messageLayer = instance.findText('Text block')
const message = messageLayer.type === 'TEXT' && messageLayer.textContent ? messageLayer.textContent : 'Message'

export default {
  example: figma.code`<Snackbar.Group>
  <Snackbar isOpen={isOpen}>
    ${message}${hasClose ? figma.code`
    <Snackbar.Meta>
      <Snackbar.Action>Close</Snackbar.Action>
    </Snackbar.Meta>` : ''}
  </Snackbar>
</Snackbar.Group>`,
  imports: ['import { Snackbar } from "@moondesignsystem/react"'],
  id: 'moon-snackbar',
  metadata: { nestable: false },
}
