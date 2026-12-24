import { loadLocalSettings } from './loadLocalSettings'

const reply = (body: unknown) => vi.fn().mockResolvedValue({ ok: true, json: async () => body })

beforeEach(() => localStorage.clear())
afterEach(() => vi.unstubAllGlobals())

describe('loadLocalSettings', () => {
  it('copies a saved file into the browser storage', async () => {
    vi.stubGlobal('fetch', reply({ 'ledger:age': 40, 'other:x': 1 }))
    await loadLocalSettings()
    expect(localStorage.getItem('ledger:age')).toBe('40')
    expect(localStorage.getItem('other:x')).toBeNull()
  })
  it('lets the file win over what the browser held', async () => {
    localStorage.setItem('ledger:age', '20')
    vi.stubGlobal('fetch', reply({ 'ledger:age': 40 }))
    await loadLocalSettings()
    expect(localStorage.getItem('ledger:age')).toBe('40')
  })
  it('saves what the browser holds as the first file when there is none', async () => {
    localStorage.setItem('ledger:age', '20')
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({}) })
      .mockResolvedValueOnce({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    await loadLocalSettings()
    expect(fetchMock).toHaveBeenLastCalledWith('/api/local', expect.objectContaining({ method: 'PUT', body: JSON.stringify({ 'ledger:age': 20 }) }))
    expect(localStorage.getItem('ledger:age')).toBe('20')
  })
  it('does nothing when the server does not answer', async () => {
    localStorage.setItem('ledger:age', '20')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')))
    await expect(loadLocalSettings()).resolves.toBeUndefined()
    expect(localStorage.getItem('ledger:age')).toBe('20')
  })
})
