import { CATEGORY_ORDER, type AnswerMap, type Audience, type Category } from './model'

export const CONSENT_VERSION = 'privacy-consent-v1-2026-08-20'

export type LeadInput = {
  name: string
  phone: string
  audience: Audience
  totalScore: number
  categoryScores: Record<Category, number>
  weakestCategory: Category
  answers: AnswerMap
  requiredConsent: boolean
  marketingConsent: boolean
  consentVersion: string
  website: string
}

export type ValidLeadInput = LeadInput & { phone: string }

export type ValidationResult =
  | { ok: true; value: ValidLeadInput }
  | { ok: false; message: string }

export function validateLeadInput(input: LeadInput): ValidationResult {
  const name = input.name.trim()
  if (name.length < 2 || name.length > 30) {
    return { ok: false, message: '이름을 2자 이상 입력해 주세요.' }
  }

  const phone = input.phone.replace(/\D/g, '')
  if (!/^0\d{9,10}$/.test(phone)) {
    return { ok: false, message: '연락처를 정확히 입력해 주세요.' }
  }

  if (!input.requiredConsent) {
    return { ok: false, message: '개인정보 수집·이용 동의가 필요합니다.' }
  }

  if (input.website.trim()) {
    return { ok: false, message: '제출을 확인할 수 없습니다.' }
  }

  const answers = Object.values(input.answers)
  const categoriesAreValid = CATEGORY_ORDER.every((category) => {
    const score = input.categoryScores[category]
    return Number.isInteger(score) && score >= 0 && score <= 20
  })
  if (
    !['owner', 'trainer'].includes(input.audience) ||
    !Number.isInteger(input.totalScore) ||
    input.totalScore < 0 ||
    input.totalScore > 100 ||
    answers.length !== 10 ||
    answers.some((answer) => ![0, 5, 10].includes(answer)) ||
    !categoriesAreValid ||
    !CATEGORY_ORDER.includes(input.weakestCategory) ||
    input.consentVersion !== CONSENT_VERSION
  ) {
    return { ok: false, message: '진단 결과를 다시 확인해 주세요.' }
  }

  return { ok: true, value: { ...input, name, phone } }
}
