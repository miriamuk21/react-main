// url=<MOON_FIGMA>?node-id=39718-36356
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Pagination.tsx
// component=Pagination
import figma from 'figma'
const instance = figma.selectedInstance

// The Figma component has one variant with previous / next buttons, so hasControls is always on.
// The page count is the last page number shown.
const pages = instance.findLayers((node) => node.name === 'Tab text', { traverseInstances: true })
const last = pages[pages.length - 1]
const length = last && last.type === 'TEXT' && last.textContent ? last.textContent : '10'

export default {
  example: figma.code`<Pagination length={${length}} activePage={page} onPageChange={setPage} hasControls />`,
  imports: ['import { Pagination } from "@moondesignsystem/react"'],
  id: 'moon-pagination',
  metadata: { nestable: true },
}
