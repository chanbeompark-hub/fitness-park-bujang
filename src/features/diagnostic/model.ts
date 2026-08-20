export type Audience = 'owner' | 'trainer'

export type Category = 'acquisition' | 'content' | 'conversion' | 'crm' | 'retention'

export type AnswerScore = 0 | 5 | 10

export type AnswerMap = Record<string, AnswerScore>

export type DiagnosticQuestion = {
  id: string
  audience: Audience
  category: Category
  prompt: string
  help: string
}

export type DiagnosticStage = 'foundation' | 'systemizing' | 'optimizing' | 'scaling'

export type DiagnosticResult = {
  totalScore: number
  stage: DiagnosticStage
  categoryScores: Record<Category, number>
  weakestCategory: Category
  recommendations: [string, string, string]
}

export const CATEGORY_ORDER: Category[] = [
  'acquisition',
  'content',
  'conversion',
  'crm',
  'retention',
]

export const CATEGORY_LABELS: Record<Category, string> = {
  acquisition: '고객 유입',
  content: '콘텐츠',
  conversion: '상담 전환',
  crm: '고객 CRM',
  retention: '재등록',
}
