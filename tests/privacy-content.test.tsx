import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { SiteFooter } from '../src/components/SiteFooter'

test('개인정보 처리방침을 열고 핵심 처리 조건을 확인할 수 있다', async () => {
  const user = userEvent.setup()
  render(<SiteFooter />)

  const openButton = screen.getByRole('button', { name: '개인정보 처리방침' })
  await user.click(openButton)

  const dialog = screen.getByRole('dialog', { name: '개인정보 처리방침' })
  expect(dialog).toHaveTextContent('박부장')
  expect(dialog).toHaveTextContent('pcbpcb1990@gmail.com')
  expect(dialog).toHaveTextContent('수집일로부터 1년')

  const closeButton = screen.getByRole('button', { name: '처리방침 닫기' })
  expect(closeButton).toHaveFocus()
  const modalEmail = within(dialog).getByRole('link', { name: 'pcbpcb1990@gmail.com' })
  await user.tab({ shift: true })
  expect(modalEmail).toHaveFocus()
  await user.tab()
  expect(closeButton).toHaveFocus()

  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(openButton).toHaveFocus()
  expect(document.body.style.overflow).toBe('')
})
