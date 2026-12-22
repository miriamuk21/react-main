// url=<MOON_FIGMA>?node-id=39718-26010
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Dropdown.tsx
// component=Dropdown
import figma from 'figma'
const instance = figma.selectedInstance

// "Type" has one value (Single). "Custom" swaps the menu for free content: put any children in Dropdown.Content.
const custom = instance.getEnum('Custom', { True: true, False: false })

// Option labels come from the nested "Menu item" instances. They are plain strings, so joining them is safe.
const options = instance
  .findLayers((node) => node.name === 'Menu item text', { traverseInstances: true })
  .map((node) => (node.type === 'TEXT' && node.textContent ? node.textContent : 'Option'))
const items = (options.length ? options : ['Option 1', 'Option 2', 'Option 3'])
  .map((text) => `      <Menu.Item>${text}</Menu.Item>`)
  .join('\n')

export default {
  example: custom
    ? figma.code`<Dropdown>
  <Dropdown.Trigger>
    <Button>Open</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>{/* custom content */}</Dropdown.Content>
</Dropdown>`
    : figma.code`<Dropdown>
  <Dropdown.Trigger>
    <Button>Open</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Menu>
${items}
    </Menu>
  </Dropdown.Content>
</Dropdown>`,
  imports: ['import { Button, Dropdown, Menu } from "@moondesignsystem/react"'],
  id: 'moon-dropdown',
  metadata: { nestable: false },
}
