import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Diagnostic } from '../src/features/diagnostic/Diagnostic'

describe('interactive diagnostic', () => {
  it('blocks unanswered progress and completes an anonymous result', async () => {
    const user = userEvent.setup()
    render(<Diagnostic />)

    await user.click(screen.getByRole('button', { name: /센터 대표/ }))
    await user.click(screen.getByRole('button', { name: '다음' }))
    expect(screen.getByRole('alert')).toHaveTextContent('답변을 선택해 주세요.')

    for (let index = 0; index < 10; index += 1) {
      await user.click(screen.getByRole('button', { name: '체계적으로 운영 중' }))
      await user.click(screen.getByRole('button', { name: index === 9 ? '결과 보기' : '다음' }))
    }

    expect(screen.getByRole('heading', { name: /100점/ })).toBeVisible()
    expect(screen.getByText('확장·스케일 단계')).toBeVisible()
    expect(screen.getByText(/개인정보 없이도 위 결과를 확인/)).toBeVisible()
  })

  it('keeps the result visible when lead storage fails', async () => {
    const user = userEvent.setup()
    const submitLeadFn = vi.fn().mockResolvedValue({ ok: false, reason: 'server_error' })
    render(<Diagnostic submitLeadFn={submitLeadFn} />)

    await user.click(screen.getByRole('button', { name: /개인 트레이너/ }))
    for (let index = 0; index < 10; index += 1) {
      await user.click(screen.getByRole('button', { name: '부분적으로 운영 중' }))
      await user.click(screen.getByRole('button', { name: index === 9 ? '결과 보기' : '다음' }))
    }
    await user.type(screen.getByLabelText('이름'), '박부장')
    await user.type(screen.getByLabelText('연락처'), '010-1234-5678')
    await user.click(screen.getByLabelText(/\[필수\]/))
    await user.click(screen.getByRole('button', { name: /진단 결과 저장/ }))

    expect(await screen.findByRole('alert')).toHaveTextContent('정보가 저장되지 않았습니다.')
    expect(screen.getByRole('heading', { name: /50점/ })).toBeVisible()
    expect(submitLeadFn).toHaveBeenCalledTimes(1)
  })
})
