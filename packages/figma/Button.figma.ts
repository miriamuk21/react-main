// url=<MOON_FIGMA>?node-id=39718-19691
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const size = instance.getEnum('Size', { xl: 'xl', lg: 'lg', md: 'md', sm: 'sm', xs: 'xs' })
const variant = instance.getEnum('Type', { Fill: 'fill', Outline: 'outline', Ghost: 'ghost' })
const iconPosition = instance.getEnum('Icon', { Left: 'start', Right: 'end', None: 'none', Center: 'only' })
// "state" (rest / hover / focus) is a visual interaction state with no code prop.

// The icon is a nested instance with no component property: render whatever is placed there.
const iconLayer = iconPosition === 'none' ? undefined : instance.findLayers((node) => node.type === 'INSTANCE')[0]
let icon
if (iconLayer && iconLayer.type === 'INSTANCE') {
  icon = iconLayer.executeTemplate().example
}

const sizeProp = size === 'md' ? '' : figma.code` size="${size}"`
const variantProp = variant === 'fill' ? '' : figma.code` variant="${variant}"`

let example
if (iconPosition === 'only') {
  example = figma.code`<IconButton${sizeProp}${variantProp} aria-label="${label}">${icon}</IconButton>`
} else if (iconPosition === 'start') {
  example = figma.code`<Button${sizeProp}${variantProp}>
  ${icon}
  ${label}
</Button>`
} else if (iconPosition === 'end') {
  example = figma.code`<Button${sizeProp}${variantProp}>
  ${label}
  ${icon}
</Button>`
} else {
  example = figma.code`<Button${sizeProp}${variantProp}>${label}</Button>`
}

export default {
  example,
  imports: [
    iconPosition === 'only'
      ? 'import { IconButton } from "@moondesignsystem/react"'
      : 'import { Button } from "@moondesignsystem/react"',
  ],
  id: 'moon-button',
  metadata: { nestable: true },
}
