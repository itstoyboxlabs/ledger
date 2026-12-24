import { startLocalSync } from './startLocalSync'

const realSet = Storage.prototype.setItem
const realRemove = Storage.prototype.removeItem

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
})
afterEach(() => {
  Storage.prototype.setItem = realSet
  Storage.prototype.removeItem = realRemove
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('startLocalSync', () => {
  it('saves the settings once, shortly after a burst of changes', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    startLocalSync()
    localStorage.setItem('ledger:a', '1')
    localStorage.setItem('ledger:a', '2')
    await vi.advanceTimersByTimeAsync(500)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ 'ledger:a': 2 })
  })
  it('saves after a removal too', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    localStorage.setItem('ledger:a', '1')
    startLocalSync()
    localStorage.removeItem('ledger:a')
    await vi.advanceTimersByTimeAsync(500)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({})
  })
  it('ignores keys that are not ledger settings', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    startLocalSync()
    localStorage.setItem('other', '1')
    await vi.advanceTimersByTimeAsync(500)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
