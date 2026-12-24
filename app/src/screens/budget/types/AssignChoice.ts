// What was picked in an Assign menu: an existing row by id, or a new expense or a new subscription.
export type AssignChoice = { rowId: string } | { newRow: 'manual' | 'subscription' }
