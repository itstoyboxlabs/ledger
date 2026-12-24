import { sortNotes } from './sortNotes'
import type { Note } from '@/shared/types/Note'

const n = (id: string, createdAt: number, pinned = false): Note => ({ id, text: id, createdAt, pinned })

describe('sortNotes', () => {
  it('puts pinned notes first and the newest first', () => {
    expect(sortNotes([n('old', 1), n('new', 3), n('pin', 2, true)]).map((x) => x.id)).toEqual(['pin', 'new', 'old'])
  })
  it('leaves the list it was given alone', () => {
    const list = [n('a', 1), n('b', 2)]
    sortNotes(list)
    expect(list.map((x) => x.id)).toEqual(['a', 'b'])
  })
})
