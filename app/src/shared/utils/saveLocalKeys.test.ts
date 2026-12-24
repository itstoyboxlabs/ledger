import { saveLocalKeys } from './saveLocalKeys'

afterEach(() => vi.unstubAllGlobals())

describe('saveLocalKeys', () => {
  it('sends the ledger settings to /api/local', async () => {
    localStorage.clear()
    localStorage.setItem('ledger:age', '34')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    await saveLocalKeys()
    expect(fetchMock).toHaveBeenCalledWith('/api/local', expect.objectContaining({ method: 'PUT', body: JSON.stringify({ 'ledger:age': 34 }) }))
  })
})
