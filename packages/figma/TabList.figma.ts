// url=<MOON_FIGMA>?node-id=39718-47803
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/TabList.tsx
// component=TabList
import figma from 'figma'
const instance = figma.selectedInstance

// The Figma "Tabs" component is a single tab.
const label = instance.getString('Tab text')
const size = instance.getEnum('Size', { md: 'md', sm: 'sm' })
// "Type" (Underline / Pill / Default) has no TabList prop: the code uses one tab style.
// "Leading element", "Trailing Element" and "Icon only" mean icon children inside TabList.Item.

export default {
  example: figma.code`<TabList${size === 'md' ? '' : figma.code` size="${size}"`} onTabChange={setTab}>
  <TabList.Item>${label}</TabList.Item>
  <TabList.Item>Tab 2</TabList.Item>
</TabList>`,
  imports: ['import { TabList } from "@moondesignsystem/react"'],
  id: 'moon-tab-list',
  metadata: { nestable: true },
}
