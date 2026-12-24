import { render, screen } from '@testing-library/react'
import { DndContext } from '@dnd-kit/core'
import { SortableContext } from '@dnd-kit/sortable'
import { Table, TableBody, TableCell } from '@/shared/ui/primitives/table'
import { DragHandle } from './DragHandle'
import { SortableRow } from './SortableRow'

const wrap = (sortable: boolean) =>
  render(
    <DndContext>
      <SortableContext items={['a']}>
        <Table>
          <TableBody>
            <SortableRow id="a" sortable={sortable}>
              <TableCell>
                <DragHandle label="Move Rent" />
                Rent
              </TableCell>
            </SortableRow>
          </TableBody>
        </Table>
      </SortableContext>
    </DndContext>,
  )

describe('DragHandle and SortableRow', () => {
  it('shows a handle in a row that can be moved', () => {
    wrap(true)
    expect(screen.getByLabelText('Move Rent')).toBeInTheDocument()
    expect(screen.getByText('Rent')).toBeInTheDocument()
  })
  it('shows no handle in a plain row', () => {
    wrap(false)
    expect(screen.queryByLabelText('Move Rent')).toBeNull()
    expect(screen.getByText('Rent')).toBeInTheDocument()
  })
  it('shows no handle outside a sortable row', () => {
    render(<DragHandle label="Move X" />)
    expect(screen.queryByLabelText('Move X')).toBeNull()
  })
})
