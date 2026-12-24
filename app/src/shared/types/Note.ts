export interface Note {
  id: string
  text: string // the plain text, for search and for people reading the file
  html?: string // the formatted note, when it has formatting
  createdAt: number
  pinned: boolean
}
