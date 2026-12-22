// url=<MOON_FIGMA>?node-id=39718-18231
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Authenticator.tsx
// component=Authenticator
import figma from 'figma'
const instance = figma.selectedInstance

const length = instance.getEnum('Fields', { '6': '6', '4': '4' })

export default {
  example: figma.code`<Authenticator length={${length}} value={code} onChange={setCode} />`,
  imports: ['import { Authenticator } from "@moondesignsystem/react"'],
  id: 'moon-authenticator',
  metadata: { nestable: true },
}
