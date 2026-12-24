import { LS_PREFIX } from '@/shared/constants/LS_PREFIX'
import { saveLocalKeys } from '@/shared/utils/saveLocalKeys'

const WAIT_MS = 400

// Local mode: after any `ledger:` setting is written or removed in the browser's storage, save them all to the
// data folder a moment later. One quiet save covers a burst of typing. Call once.
export function startLocalSync(): void {
  let timer: ReturnType<typeof setTimeout> | undefined
  const flush = () => {
    timer = undefined
    saveLocalKeys().catch(() => {
      // the next change tries again
    })
  }
  const touched = (key: string) => {
    if (!key.startsWith(LS_PREFIX)) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(flush, WAIT_MS)
  }
  const setItem = Storage.prototype.setItem
  const removeItem = Storage.prototype.removeItem
  Storage.prototype.setItem = function (key: string, value: string) {
    setItem.call(this, key, value)
    if (this === localStorage) touched(key)
  }
  Storage.prototype.removeItem = function (key: string) {
    removeItem.call(this, key)
    if (this === localStorage) touched(key)
  }
  window.addEventListener('pagehide', () => {
    if (timer) {
      clearTimeout(timer)
      flush()
    }
  })
}
