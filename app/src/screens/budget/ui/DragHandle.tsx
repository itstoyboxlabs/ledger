import { useContext } from 'react'
import { GripVertical } from 'lucide-react'
import { RowDragContext } from '@/screens/budget/ui/RowDragContext'

// The grip at the left of a row. Nothing shows outside a sortable row.
export function DragHandle({ label }: { label: string }) {
  const drag = useContext(RowDragContext)
  if (!drag) return null
  return (
    <span
      ref={drag.setActivatorNodeRef}
      {...drag.attributes}
      {...drag.listeners}
      aria-label={label}
      title="Drag to move, or press Space and use the arrow keys"
      style={{ touchAction: 'none' }}
      className="-ml-1 cursor-grab select-none text-[var(--text-muted)] hover:text-white focus-visible:text-white active:cursor-grabbing"
    >
      <GripVertical className="size-4" />
    </span>
  )
}
