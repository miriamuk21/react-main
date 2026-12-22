// url=<MOON_FIGMA>?node-id=39718-6001
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Avatar.tsx
// component=Avatar
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { '2xl': '2xl', xl: 'xl', lg: 'lg', md: 'md', sm: 'sm', xs: 'xs' })
const type = instance.getEnum('Type', { Initials: 'initials', Image: 'image' })
// The four "Badge - BR / TR / TL / BL" booleans have no Avatar prop. Place a Badge around the Avatar if needed.

const initialsLayer = instance.findText('Initials')
const initials = initialsLayer.type === 'TEXT' && initialsLayer.textContent ? initialsLayer.textContent : 'AB'

const sizeProp = size === 'md' ? '' : figma.code` size="${size}"`

export default {
  example:
    type === 'image'
      ? figma.code`<Avatar${sizeProp}>
  <img src="/avatar.jpg" alt="" />
</Avatar>`
      : figma.code`<Avatar${sizeProp}>${initials}</Avatar>`,
  imports: ['import { Avatar } from "@moondesignsystem/react"'],
  id: 'moon-avatar',
  metadata: { nestable: true },
}
