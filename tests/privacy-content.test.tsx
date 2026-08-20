import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SiteFooter } from '../src/components/SiteFooter'

test('개인정보 처리방침을 열고 핵심 처리 조건을 확인할 수 있다', async () => {
  const user = userEvent.setup()
  render(<SiteFooter />)

  await user.click(screen.getByRole('button', { name: '개인정보 처리방침' }))

  const dialog = screen.getByRole('dialog', { name: '개인정보 처리방침' })
  expect(dialog).toHaveTextContent('박부장')
  expect(dialog).toHaveTextContent('pcbpcb1990@gmail.com')
  expect(dialog).toHaveTextContent('수집일로부터 1년')

  await user.click(screen.getByRole('button', { name: '처리방침 닫기' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
