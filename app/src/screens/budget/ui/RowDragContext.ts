import { createContext } from 'react'
import type { DraggableAttributes, DraggableSyntheticListeners } from '@dnd-kit/core'

// What a row's drag handle needs from the sortable row around it.
export type RowDragValue = {
  attributes: DraggableAttributes
  listeners: DraggableSyntheticListeners
  setActivatorNodeRef: (el: HTMLElement | null) => void
}

export const RowDragContext = createContext<RowDragValue | null>(null)
