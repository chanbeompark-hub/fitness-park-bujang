import { describe, expect, it } from 'vitest'
import { getQuestions } from '../src/features/diagnostic/questions'
import { calculateResult } from '../src/features/diagnostic/scoring'
import type { AnswerMap } from '../src/features/diagnostic/model'

function answersFor(audience: 'owner' | 'trainer', score: 0 | 5 | 10): AnswerMap {
  return Object.fromEntries(getQuestions(audience).map((question) => [question.id, score]))
}

describe('fitness growth diagnostic', () => {
  it('provides ten questions across five balanced categories for each audience', () => {
    for (const audience of ['owner', 'trainer'] as const) {
      const questions = getQuestions(audience)
      expect(questions).toHaveLength(10)
      const counts = questions.reduce<Record<string, number>>((result, question) => {
        result[question.category] = (result[question.category] ?? 0) + 1
        return result
      }, {})
      expect(Object.values(counts)).toEqual([2, 2, 2, 2, 2])
    }
  })

  it('maps zero, middle, and perfect scores to the agreed stages', () => {
    expect(calculateResult('owner', answersFor('owner', 0))).toMatchObject({
      totalScore: 0,
      stage: 'foundation',
    })
    expect(calculateResult('owner', answersFor('owner', 5))).toMatchObject({
      totalScore: 50,
      stage: 'systemizing',
    })
    expect(calculateResult('trainer', answersFor('trainer', 10))).toMatchObject({
      totalScore: 100,
      stage: 'scaling',
    })
  })

  it('selects the weakest category deterministically and returns three actions', () => {
    const answers = answersFor('owner', 10)
    for (const question of getQuestions('owner').filter((item) => item.category === 'crm')) {
      answers[question.id] = 0
    }

    const result = calculateResult('owner', answers)

    expect(result.weakestCategory).toBe('crm')
    expect(result.categoryScores.crm).toBe(0)
    expect(result.recommendations).toHaveLength(3)
    expect(result.recommendations.every((item) => item.length > 8)).toBe(true)
  })

  it('rejects incomplete answer maps', () => {
    expect(() => calculateResult('trainer', {})).toThrow('모든 진단 문항에 답변해 주세요.')
  })
})
