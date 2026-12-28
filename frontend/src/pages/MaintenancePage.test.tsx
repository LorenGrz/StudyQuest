import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MaintenancePage from './MaintenancePage'

describe('MaintenancePage', () => {
  it('explains the outage and offers no way to log in', () => {
    render(<MaintenancePage />)

    expect(screen.getByRole('heading', { name: 'Estamos en mantenimiento' })).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
