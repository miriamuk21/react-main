// url=<MOON_FIGMA>?node-id=39718-29954
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Menu.tsx
// component=Menu
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Menu item label')
const hasMeta = instance.getEnum('Meta', { True: true, False: false })
const radioLeft = instance.getEnum('Radio left', { True: true, False: false })
const radioRight = instance.getEnum('Radio right', { True: true, False: false })
const checkboxLeft = instance.getEnum('Checkbox left', { True: true, False: false })
const checkboxRight = instance.getEnum('Checkbox right', { True: true, False: false })
// "Label", "Multi line", "Leading element", "Trailing element" and "Nested left" change layout only:
// Menu.Item takes free children, so add the extra content there.

const before = radioLeft ? '<Radio name="menu" />' : checkboxLeft ? '<Checkbox />' : ''
const after = radioRight ? '<Radio name="menu" />' : checkboxRight ? '<Checkbox />' : ''
const imports = ['import { Menu } from "@moondesignsystem/react"']
if (radioLeft || radioRight) imports.push('import { Radio } from "@moondesignsystem/react"')
if (checkboxLeft || checkboxRight) imports.push('import { Checkbox } from "@moondesignsystem/react"')

export default {
  example: figma.code`<Menu>
  <Menu.Item>
    ${before}${label}${hasMeta ? figma.code`
    <Menu.Meta>Meta</Menu.Meta>` : ''}${after}
  </Menu.Item>
</Menu>`,
  imports,
  id: 'moon-menu',
  metadata: { nestable: true },
}
