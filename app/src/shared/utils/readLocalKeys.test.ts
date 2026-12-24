import { readLocalKeys } from './readLocalKeys'

beforeEach(() => localStorage.clear())

describe('readLocalKeys', () => {
  it('reads every ledger setting as parsed values', () => {
    localStorage.setItem('ledger:age', '34')
    localStorage.setItem('ledger:view', '"tools"')
    expect(readLocalKeys()).toEqual({ 'ledger:age': 34, 'ledger:view': 'tools' })
  })
  it('leaves out other keys and the per browser ones', () => {
    localStorage.setItem('other', '1')
    localStorage.setItem('ledger:counted', '"2026-12-24"')
    localStorage.setItem('ledger:age', '34')
    expect(readLocalKeys()).toEqual({ 'ledger:age': 34 })
  })
  it('keeps a value that is not JSON as text', () => {
    localStorage.setItem('ledger:odd', 'hello')
    expect(readLocalKeys()).toEqual({ 'ledger:odd': 'hello' })
  })
})
