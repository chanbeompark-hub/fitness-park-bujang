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

  it('uses only the selected transparent people cutouts instead of rectangular photo cards', () => {
    render(<App />)

    expect(screen.getByRole('img', { name: '박부장 피트니스 마케팅 교육자 프로필' })).toBeVisible()
    expect(screen.getByRole('img', { name: '관리자 리딩 교육을 진행하는 강사' })).toBeVisible()
    expect(screen.getByRole('img', { name: '마케팅 강의를 진행하는 박부장' })).toBeVisible()
    expect(document.querySelectorAll('.portrait-cutout')).toHaveLength(3)
    expect(document.querySelector('.field-photo')).not.toBeInTheDocument()
  })

  it('anchors the opening portrait with a factual professional proof line', () => {
    render(<App />)

    expect(screen.getByText('현장 기반 운영자 · 마케팅 교육자')).toBeVisible()
    expect(screen.getByText('센터 운영 · 트레이너 마케팅 · 시스템 교육')).toBeVisible()
  })

  it('leads the six-item platform map with marketing tool education', () => {
    render(<App />)

    const platformMap = screen.getByRole('list', { name: '박부장 마케팅 플랫폼 운영 범위' })
    expect(platformMap).toBeVisible()
    const platformItems = platformMap.querySelectorAll('li')
    expect(platformItems).toHaveLength(6)
    expect(platformItems[0]).toHaveTextContent('마케팅 툴 교육')
    expect(platformItems[0]).toHaveTextContent('실전 운영 설계')
    expect(platformMap).toHaveTextContent('블로그')
    expect(platformMap).toHaveTextContent('네이버 플레이스')
    expect(platformMap).toHaveTextContent('당근')
    expect(platformMap).toHaveTextContent('Threads')
    expect(platformMap).toHaveTextContent('Instagram')
  })
})
