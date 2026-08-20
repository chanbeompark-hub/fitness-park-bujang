import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '../src/app/App'

describe('brand landing content', () => {
  it('presents the brand promise, audience tracks, and truthful system cases', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: /피트니스 사업을/ })).toBeVisible()
    expect(screen.getAllByRole('heading', { name: 'OWNER OS' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('heading', { name: 'TRAINER OS' }).length).toBeGreaterThan(0)
    expect(screen.getAllByText('마케팅 플랫폼 시스템 구축 사례').length).toBeGreaterThan(0)
    expect(screen.getByText('네이버 지역검색')).toBeVisible()
    expect(screen.getByText('Threads 고객 유입')).toBeVisible()
    expect(screen.queryByText(/\+\d+%/)).not.toBeInTheDocument()
  })

  it('links navigation sections and the verified Naver education form', () => {
    render(<App />)

    expect(screen.getByRole('navigation', { name: '주요 메뉴' })).toBeVisible()
    expect(screen.getAllByRole('link', { name: '무료 성장 진단' }).every((link) => link.getAttribute('href') === '#diagnostic')).toBe(true)
    expect(screen.getByRole('link', { name: /교육 참가 신청/ })).toHaveAttribute('href', 'https://naver.me/5ajgXgSg')
    expect(screen.getByRole('link', { name: /교육 참가 신청/ })).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
  })
})
