// url=<MOON_FIGMA>?node-id=39718-45731
// source=https://github.com/miriamuk21/react-main/blob/main/packages/src/components/Table.tsx
// component=Table
import figma from 'figma'

// The Figma table preview has one variant and no properties to map. This is the
// composition the Moon Table expects.
export default {
  example: figma.code`<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeadCell>Name</Table.HeadCell>
      <Table.HeadCell>Status</Table.HeadCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Cell</Table.Cell>
      <Table.Cell>Cell</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>`,
  imports: ['import { Table } from "@moondesignsystem/react"'],
  id: 'moon-table',
  metadata: { nestable: false },
}
