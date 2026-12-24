import { render, screen } from '@testing-library/react'
import { DndContext } from '@dnd-kit/core'
import { SortableContext } from '@dnd-kit/sortable'
import { Table, TableBody, TableCell } from '@/shared/ui/primitives/table'
import { SortableRow } from './SortableRow'

const wrap = (sortable: boolean) =>
  render(
    <DndContext>
      <SortableContext items={['a']}>
        <Table>
          <TableBody>
            <SortableRow id="a" sortable={sortable} className="mine">
              <TableCell>Rent</TableCell>
            </SortableRow>
          </TableBody>
        </Table>
      </SortableContext>
    </DndContext>,
  )

describe('SortableRow', () => {
  it('renders its cells and keeps its class when it can be moved', () => {
    wrap(true)
    expect(screen.getByText('Rent').closest('tr')).toHaveClass('mine')
  })
  it('renders its cells when it cannot be moved', () => {
    wrap(false)
    expect(screen.getByText('Rent')).toBeInTheDocument()
  })
})
