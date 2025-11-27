import { render, screen } from '@testing-library/react'
import { Portfolio } from '@/components/portfolio'

// Mock Next.js Link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>
  }
})

describe('Portfolio Component', () => {
  it('renders portfolio section', () => {
    render(<Portfolio />)
    expect(screen.getByText('Our Portfolio')).toBeInTheDocument()
  })

  it('displays portfolio companies', () => {
    render(<Portfolio />)
    expect(screen.getByText('Slate')).toBeInTheDocument()
    expect(screen.getByText('Hooti')).toBeInTheDocument()
  })

  it('shows filters', () => {
    render(<Portfolio />)
    expect(screen.getByText('Filters')).toBeInTheDocument()
  })
})

