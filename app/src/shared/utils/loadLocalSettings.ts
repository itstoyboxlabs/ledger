import { LS_PREFIX } from '@/shared/constants/LS_PREFIX'
import { isObj } from '@/shared/utils/isObj'
import { readLocalKeys } from '@/shared/utils/readLocalKeys'
import { saveLocalKeys } from '@/shared/utils/saveLocalKeys'

// Local mode, before the first render: the data folder is the source of truth for the browser-side settings.
// A saved file is copied into the browser's storage. With no file yet, what the browser already holds is saved
// as the first file, so nothing is lost the first time.
export async function loadLocalSettings(): Promise<void> {
  try {
    const r = await fetch('/api/local', { headers: { accept: 'application/json' } })
    if (!r.ok) return
    const saved: unknown = await r.json()
    if (isObj(saved) && Object.keys(saved).length > 0) {
      for (const [k, v] of Object.entries(saved)) {
        if (k.startsWith(LS_PREFIX)) localStorage.setItem(k, JSON.stringify(v))
      }
    } else if (Object.keys(readLocalKeys()).length > 0) {
      await saveLocalKeys()
    }
  } catch {
    // no server or no storage: the app runs on the browser's own copy
  }
}
