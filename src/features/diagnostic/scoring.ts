import { getQuestions } from './questions'
import {
  CATEGORY_ORDER,
  type AnswerMap,
  type Audience,
  type Category,
  type DiagnosticResult,
  type DiagnosticStage,
} from './model'

const recommendations: Record<Category, [string, string, string]> = {
  acquisition: [
    '문의가 들어오는 채널을 한 달 동안 빠짐없이 기록하세요.',
    '네이버·당근·소개 채널마다 고객이 해야 할 다음 행동을 하나로 정하세요.',
    '가장 반응이 좋은 지역 키워드와 고객 문제를 한 문장으로 정리하세요.',
  ],
  content: [
    '고객 질문을 기준으로 반복 가능한 콘텐츠 주제 다섯 개를 만드세요.',
    '검색·관계·신뢰 형성 중 각 콘텐츠의 역할을 발행 전에 표시하세요.',
    '모든 콘텐츠 끝에 상담 또는 진단으로 이어지는 한 가지 행동을 넣으세요.',
  ],
  conversion: [
    '문의부터 등록까지 상담 단계를 한 장의 흐름도로 표준화하세요.',
    '가격 설명 전에 목표·장벽·우선순위를 묻는 질문을 준비하세요.',
    '미결제 고객의 후속 연락 시점과 문구를 미리 정하세요.',
  ],
  crm: [
    '문의·상담·체험·등록 고객을 상태별로 한곳에 기록하세요.',
    '예약 확인과 당일 알림, 상담 후속 문구를 표준화하세요.',
    '매주 한 번 후속 연락이 필요한 고객 목록을 점검하세요.',
  ],
  retention: [
    '회원권 종료 전에 진행 상황을 공유하는 기준 시점을 정하세요.',
    '재등록·휴면·이탈 사유를 같은 분류로 기록하세요.',
    '성과 확인 뒤 소개와 리뷰를 요청하는 자연스러운 순간을 설계하세요.',
  ],
}

function stageFor(score: number): DiagnosticStage {
  if (score <= 30) return 'foundation'
  if (score <= 60) return 'systemizing'
  if (score <= 80) return 'optimizing'
  return 'scaling'
}

export function calculateResult(audience: Audience, answers: AnswerMap): DiagnosticResult {
  const questions = getQuestions(audience)
  const validScores = new Set([0, 5, 10])
  if (questions.some((question) => !validScores.has(answers[question.id]))) {
    throw new Error('모든 진단 문항에 답변해 주세요.')
  }

  const categoryScores = Object.fromEntries(CATEGORY_ORDER.map((category) => [category, 0])) as Record<Category, number>
  for (const question of questions) {
    categoryScores[question.category] += answers[question.id]
  }

  const totalScore = Object.values(categoryScores).reduce((sum, score) => sum + score, 0)
  const weakestCategory = CATEGORY_ORDER.reduce((weakest, category) =>
    categoryScores[category] < categoryScores[weakest] ? category : weakest,
  )

  return {
    totalScore,
    stage: stageFor(totalScore),
    categoryScores,
    weakestCategory,
    recommendations: recommendations[weakestCategory],
  }
}
