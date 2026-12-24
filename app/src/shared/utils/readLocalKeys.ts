import { LS_PREFIX } from '@/shared/constants/LS_PREFIX'

// Keys that belong to this browser only and are never copied to the data folder.
const THIS_BROWSER_ONLY = new Set(['ledger:counted'])

// Every `ledger:` setting in the browser's storage as { key: value }, the shape of `local` in an export.
export function readLocalKeys(): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (!k || !k.startsWith(LS_PREFIX) || THIS_BROWSER_ONLY.has(k)) continue
      const raw = localStorage.getItem(k)
      if (raw === null) continue
      try {
        out[k] = JSON.parse(raw)
      } catch {
        out[k] = raw
      }
    }
  } catch {
    // storage unavailable
  }
  return out
}
