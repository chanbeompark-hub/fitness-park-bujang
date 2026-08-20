import { describe, expect, test } from 'vitest'
import { readLimitedBody, validateSubmission } from '../supabase/functions/submit-diagnostic/validation'
import { validLead } from './fixtures/lead'

describe('Edge Function submission validation', () => {
  test('accepts the exact owner answer set and recomputes all derived scores', () => {
    const input = { ...validLead, totalScore: 100, weakestCategory: 'retention' }
    const result = validateSubmission(input)

    expect(result?.totalScore).toBe(50)
    expect(result?.categoryScores).toEqual({ acquisition: 10, content: 10, conversion: 10, crm: 10, retention: 10 })
    expect(result?.weakestCategory).toBe('acquisition')
  })

  test('rejects arbitrary or audience-mismatched question IDs', () => {
    const arbitrary = { ...validLead, answers: Object.fromEntries(Array.from({ length: 10 }, (_, index) => [`x-${index}`, 5])) }
    const trainerAnswer = { ...validLead, answers: { ...validLead.answers, 'trainer-acquisition-1': 5 } }

    expect(validateSubmission(arbitrary)).toBeNull()
    expect(validateSubmission(trainerAnswer)).toBeNull()
  })

  test('rejects null and non-object payloads without throwing', () => {
    expect(validateSubmission(null)).toBeNull()
    expect(validateSubmission('0000000000')).toBeNull()
  })

  test('stops streaming a request as soon as the byte limit is exceeded', async () => {
    const encoder = new TextEncoder()
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode('12345'))
        controller.enqueue(encoder.encode('67890'))
        controller.close()
      },
    })

    await expect(readLimitedBody(stream, 8)).resolves.toBeNull()
  })
})
