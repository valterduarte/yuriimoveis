// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import ConsorcioPlanner from './ConsorcioPlanner'

afterEach(cleanup)

describe('ConsorcioPlanner', () => {
  it('estimates the BCB real estate reference using credit plus total administration fee over the term', () => {
    render(<ConsorcioPlanner />)

    expect(screen.getByText((text) => text.includes('1.077,59'))).toBeTruthy()
    expect(screen.getByText((text) => text.includes('188,42'))).toBeTruthy()
  })

  it('uses the BCB automobile reference when the vehicle segment is selected', () => {
    render(<ConsorcioPlanner initialSegment="automovel" lockSegment />)

    expect(screen.getByText((text) => text.includes('971,82'))).toBeTruthy()
    expect(screen.getByText((text) => text.includes('127,93'))).toBeTruthy()
  })
})
