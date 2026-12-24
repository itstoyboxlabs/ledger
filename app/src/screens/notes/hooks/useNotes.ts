import { useEffect, useRef, useState } from 'react'
import { getNotes } from '@/shared/utils/getNotes'
import { saveNotes } from '@/shared/utils/saveNotes'
import { newId } from '@/shared/utils/newId'
import { track } from '@/shared/utils/track'
import type { Note } from '@/shared/types/Note'

// Your notes, loaded once and saved after every change. `null` until they load.
export function useNotes() {
  const [notes, setNotes] = useState<Note[] | null>(null)
  const [error, setError] = useState(false)
  const latest = useRef<Note[]>([])
  useEffect(() => {
    getNotes()
      .then((f) => {
        latest.current = f.notes ?? []
        setNotes(latest.current)
      })
      .catch(() => setError(true))
  }, [])
  const persist = (next: Note[]) => {
    latest.current = next
    setNotes(next)
    track('notes_changed')
    saveNotes(next).catch(() => setError(true))
  }
  return {
    notes,
    error,
    add: (text: string, html: string) => persist([...latest.current, { id: newId('n'), text, html, createdAt: Date.now(), pinned: false }]),
    update: (id: string, text: string, html: string) => persist(latest.current.map((n) => (n.id === id ? { ...n, text, html } : n))),
    remove: (id: string) => persist(latest.current.filter((n) => n.id !== id)),
    togglePin: (id: string) => persist(latest.current.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))),
  }
}
