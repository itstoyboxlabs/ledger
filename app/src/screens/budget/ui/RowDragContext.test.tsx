import { useContext } from 'react'
import { render, screen } from '@testing-library/react'
import { RowDragContext } from './RowDragContext'

function Probe() {
  return <span>{useContext(RowDragContext) === null ? 'no drag' : 'drag'}</span>
}

describe('RowDragContext', () => {
  it('has no drag handle by default', () => {
    render(<Probe />)
    expect(screen.getByText('no drag')).toBeInTheDocument()
  })
})
