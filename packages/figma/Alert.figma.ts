// url=<MOON_FIGMA>?node-id=39718-5657
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Alert.tsx
// component=Alert
import figma from 'figma'
const instance = figma.selectedInstance

const hasTitle = instance.getEnum('Title', { True: true, False: false })
const hasClose = instance.getEnum('Close', { True: true, False: false })
// "Icon" (True / False): Alert has no icon prop; put an icon inside Alert.Content if needed.

const text = (layer: string, fallback: string) => {
  const node = instance.findText(layer)
  return node.type === 'TEXT' && node.textContent ? node.textContent : fallback
}
const title = text('Title', 'Alert title')
const description = text('Description', 'Alert description')

export default {
  example: figma.code`<Alert>
  <Alert.Content>${hasTitle ? figma.code`
    ${title}
    <Alert.Meta>${description}</Alert.Meta>` : figma.code`
    ${description}`}
  </Alert.Content>${hasClose ? figma.code`
  <Alert.Close onClick={() => {}} />` : ''}
</Alert>`,
  imports: ['import { Alert } from "@moondesignsystem/react"'],
  id: 'moon-alert',
  metadata: { nestable: false },
}
