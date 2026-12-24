import type { MatchCat } from '@/shared/types/MatchCat'

// What a budget row counts, as plain lists: whole categories or subcategories, and single merchants.
export interface MatchPick {
  cats: MatchCat[]
  merchants: string[]
}
