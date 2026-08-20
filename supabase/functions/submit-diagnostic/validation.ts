export const CONSENT_VERSION = 'privacy-consent-v1-2026-08-20'

const categoryOrder = ['acquisition', 'content', 'conversion', 'crm', 'retention'] as const
type Category = typeof categoryOrder[number]
type Audience = 'owner' | 'trainer'
type AnswerScore = 0 | 5 | 10

const questionCategories: Record<Audience, Record<string, Category>> = {
  owner: {
    'owner-acquisition-1': 'acquisition',
    'owner-acquisition-2': 'acquisition',
    'owner-content-1': 'content',
    'owner-content-2': 'content',
    'owner-conversion-1': 'conversion',
    'owner-conversion-2': 'conversion',
    'owner-crm-1': 'crm',
    'owner-crm-2': 'crm',
    'owner-retention-1': 'retention',
    'owner-retention-2': 'retention',
  },
  trainer: {
    'trainer-acquisition-1': 'acquisition',
    'trainer-acquisition-2': 'acquisition',
    'trainer-content-1': 'content',
    'trainer-content-2': 'content',
    'trainer-conversion-1': 'conversion',
    'trainer-conversion-2': 'conversion',
    'trainer-crm-1': 'crm',
    'trainer-crm-2': 'crm',
    'trainer-retention-1': 'retention',
    'trainer-retention-2': 'retention',
  },
}

export type ValidSubmission = {
  name: string
  phone: string
  audience: Audience
  answers: Record<string, AnswerScore>
  totalScore: number
  categoryScores: Record<Category, number>
  weakestCategory: Category
  requiredConsent: true
  marketingConsent: boolean
  consentVersion: string
}

export async function readLimitedBody(stream: ReadableStream<Uint8Array> | null, byteLimit: number) {
  if (!stream) return ''
  const reader = stream.getReader()
  const decoder = new TextDecoder()
  let totalBytes = 0
  let text = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    totalBytes += value.byteLength
    if (totalBytes > byteLimit) {
      await reader.cancel('payload_too_large')
      return null
    }
    text += decoder.decode(value, { stream: true })
  }

  return text + decoder.decode()
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function validateSubmission(value: unknown): ValidSubmission | null {
  if (!isRecord(value)) return null

  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const phone = typeof value.phone === 'string' ? value.phone.replace(/\D/g, '') : ''
  const audience = value.audience
  if (audience !== 'owner' && audience !== 'trainer') return null
  if (name.length < 2 || name.length > 30 || !/^0\d{9,10}$/.test(phone)) return null
  if (value.requiredConsent !== true || typeof value.marketingConsent !== 'boolean') return null
  if (value.consentVersion !== CONSENT_VERSION || value.website !== '') return null
  if (!isRecord(value.answers)) return null

  const expected = questionCategories[audience]
  const receivedIds = Object.keys(value.answers).sort()
  const expectedIds = Object.keys(expected).sort()
  if (receivedIds.length !== expectedIds.length || receivedIds.some((id, index) => id !== expectedIds[index])) return null

  const answers: Record<string, AnswerScore> = {}
  const categoryScores = Object.fromEntries(categoryOrder.map((category) => [category, 0])) as Record<Category, number>
  for (const id of expectedIds) {
    const score = value.answers[id]
    if (score !== 0 && score !== 5 && score !== 10) return null
    answers[id] = score
    categoryScores[expected[id]] += score
  }

  const totalScore = categoryOrder.reduce((sum, category) => sum + categoryScores[category], 0)
  const weakestCategory = categoryOrder.reduce((weakest, category) =>
    categoryScores[category] < categoryScores[weakest] ? category : weakest,
  )

  return {
    name,
    phone,
    audience,
    answers,
    totalScore,
    categoryScores,
    weakestCategory,
    requiredConsent: true,
    marketingConsent: value.marketingConsent,
    consentVersion: CONSENT_VERSION,
  }
}
