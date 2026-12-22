// url=<MOON_FIGMA>?node-id=39718-19067
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Breadcrumb.tsx
// component=Breadcrumb
import figma from 'figma'
const instance = figma.selectedInstance

// "More than 4 items", "Show Expand container", "Custom seperator" and "Icon as item"
// change the visual pattern only: Breadcrumb has no props for them. Add or remove Breadcrumb.Item children instead.
const items = instance.findLayers((node) => node.name === 'Navigation item')
const first = items[0] && items[0].type === 'TEXT' && items[0].textContent ? items[0].textContent : 'Home page'
const second = items[1] && items[1].type === 'TEXT' && items[1].textContent ? items[1].textContent : 'Sub page'
const activeLayer = instance.findText('Active navigation item')
const active = activeLayer.type === 'TEXT' && activeLayer.textContent ? activeLayer.textContent : 'Target page'

export default {
  example: figma.code`<Breadcrumb>
  <Breadcrumb.Item><a href="#">${first}</a></Breadcrumb.Item>
  <Breadcrumb.Item><a href="#">${second}</a></Breadcrumb.Item>
  <Breadcrumb.Item isActive>${active}</Breadcrumb.Item>
</Breadcrumb>`,
  imports: ['import { Breadcrumb } from "@moondesignsystem/react"'],
  id: 'moon-breadcrumb',
  metadata: { nestable: false },
}
