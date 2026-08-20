import { describe, expect, it } from 'vitest'
import { validateLeadInput } from '../src/features/diagnostic/lead'
import { validLead } from './fixtures/lead'

describe('lead validation', () => {
  it('normalizes a valid Korean mobile number', () => {
    const result = validateLeadInput(validLead)
    expect(result).toEqual({
      ok: true,
      value: expect.objectContaining({ phone: '01012345678', name: '박찬범' }),
    })
  })

  it.each([
    [{ ...validLead, name: '' }, '이름을 2자 이상 입력해 주세요.'],
    [{ ...validLead, phone: '123' }, '연락처를 정확히 입력해 주세요.'],
    [{ ...validLead, requiredConsent: false }, '개인정보 수집·이용 동의가 필요합니다.'],
    [{ ...validLead, website: 'bot-filled' }, '제출을 확인할 수 없습니다.'],
  ])('rejects invalid or automated submissions', (input, message) => {
    expect(validateLeadInput(input)).toEqual({ ok: false, message })
  })
})
