import type { Note } from '@/shared/types/Note'

// Pinned notes first, then the newest first.
export function sortNotes(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt - a.createdAt)
}
