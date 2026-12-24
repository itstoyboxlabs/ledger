// A spot in the category tree: a category, a subcategory of it, or one merchant (with where it sits).
export type MatchNode = { cat: string; sub?: string; merchant?: string }
