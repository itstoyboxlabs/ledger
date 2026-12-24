import { readLocalKeys } from '@/shared/utils/readLocalKeys'

// Writes the browser's `ledger:` settings to the data folder through the dev server.
export async function saveLocalKeys(): Promise<void> {
  await fetch('/api/local', {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(readLocalKeys()),
    keepalive: true,
  })
}
