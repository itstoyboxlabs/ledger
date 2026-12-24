import type { ComponentProps } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { TableRow } from '@/shared/ui/primitives/table'
import { RowDragContext } from '@/screens/budget/ui/RowDragContext'
import { cn } from '@/shared/utils/cn'

type SortableRowProps = ComponentProps<typeof TableRow> & { id: string; sortable: boolean }

// A table row that can be dragged to a new place by its handle. The other rows slide out of the way and leave an
// open slot where it will land. With `sortable` off it is a plain row.
export function SortableRow({ id, sortable, className, style, children, ...rest }: SortableRowProps) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: !sortable })
  return (
    <RowDragContext.Provider value={sortable ? { attributes, listeners, setActivatorNodeRef } : null}>
      <TableRow
        ref={setNodeRef}
        style={{
          ...style,
          transform: CSS.Transform.toString(transform),
          transition,
          ...(isDragging ? { position: 'relative', zIndex: 20 } : {}),
        }}
        className={cn(className, isDragging && 'bg-[var(--surface-2)] shadow-lg ring-1 ring-[var(--ring)]')}
        {...rest}
      >
        {children}
      </TableRow>
    </RowDragContext.Provider>
  )
}
