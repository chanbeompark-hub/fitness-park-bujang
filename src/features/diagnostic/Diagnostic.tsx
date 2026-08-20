import { useState } from 'react'
import { ArrowLeft, ArrowRight, Building2, Check, UserRound } from 'lucide-react'
import { PrivacyPanel } from '../privacy/PrivacyPanel'
import { CONSENT_VERSION, validateLeadInput, type LeadInput } from './lead'
import { submitLead, type SubmitResult } from './leadClient'
import type { AnswerMap, AnswerScore, Audience, DiagnosticResult as Result } from './model'
import { getQuestions } from './questions'
import { calculateResult } from './scoring'
import { DiagnosticResult } from './DiagnosticResult'

type DiagnosticProps = {
  submitLeadFn?: (input: LeadInput) => Promise<SubmitResult>
}

const answerOptions: Array<{ score: AnswerScore; label: string; description: string }> = [
  { score: 0, label: '아직 운영하지 않음', description: '기준이나 기록이 없습니다.' },
  { score: 5, label: '부분적으로 운영 중', description: '일부 실행하지만 담당자나 상황에 따라 달라집니다.' },
  { score: 10, label: '체계적으로 운영 중', description: '기준과 기록이 있고 반복해서 실행합니다.' },
]

export function Diagnostic({ submitLeadFn = submitLead }: DiagnosticProps) {
  const [audience, setAudience] = useState<Audience | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [result, setResult] = useState<Result | null>(null)
  const [questionError, setQuestionError] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [requiredConsent, setRequiredConsent] = useState(false)
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const questions = audience ? getQuestions(audience) : []
  const question = questions[currentIndex]

  function chooseAudience(nextAudience: Audience) {
    setAudience(nextAudience)
    setCurrentIndex(0)
    setAnswers({})
    setResult(null)
    setQuestionError('')
  }

  function chooseAnswer(score: AnswerScore) {
    if (!question) return
    setAnswers((current) => ({ ...current, [question.id]: score }))
    setQuestionError('')
  }

  function moveNext() {
    if (!audience || !question) return
    if (answers[question.id] === undefined) {
      setQuestionError('답변을 선택해 주세요.')
      return
    }
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((index) => index + 1)
      return
    }
    setResult(calculateResult(audience, answers))
  }

  function reset() {
    setAudience(null)
    setCurrentIndex(0)
    setAnswers({})
    setResult(null)
    setQuestionError('')
    setName('')
    setPhone('')
    setRequiredConsent(false)
    setMarketingConsent(false)
    setWebsite('')
    setSubmitState('idle')
    setSubmitMessage('')
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!audience || !result) return
    const input: LeadInput = {
      name,
      phone,
      audience,
      totalScore: result.totalScore,
      categoryScores: result.categoryScores,
      weakestCategory: result.weakestCategory,
      answers,
      requiredConsent,
      marketingConsent,
      consentVersion: CONSENT_VERSION,
      website,
    }
    const validation = validateLeadInput(input)
    if (!validation.ok) {
      setSubmitState('error')
      setSubmitMessage(validation.message)
      return
    }

    setSubmitState('submitting')
    setSubmitMessage('')
    const response = await submitLeadFn(validation.value)
    if (response.ok) {
      setSubmitState('success')
      setSubmitMessage('진단 결과가 안전하게 저장되었습니다. 상담 연결을 위해 확인하겠습니다.')
    } else {
      setSubmitState('error')
      setSubmitMessage(response.reason === 'not_configured'
        ? '현재 DB 연결 설정이 완료되지 않아 정보가 저장되지 않았습니다.'
        : '정보가 저장되지 않았습니다. 결과는 그대로 유지되니 잠시 후 다시 시도해 주세요.')
    }
  }

  return (
    <section className="diagnostic" id="diagnostic" aria-labelledby="diagnostic-title">
      <div className="section-heading on-dark">
        <p className="eyebrow">FREE GROWTH DIAGNOSTIC</p>
        <h2 id="diagnostic-title">지금 성장을 막는<br />구간부터 찾으세요.</h2>
        <p>10개 질문으로 고객 유입·콘텐츠·상담·CRM·재등록 시스템을 점검합니다.</p>
      </div>

      {!audience && (
        <div className="audience-selector">
          <p>진단할 유형을 선택하세요.</p>
          <button type="button" onClick={() => chooseAudience('owner')}><Building2 /><span><b>센터 대표</b>OWNER OS 진단</span><ArrowRight /></button>
          <button type="button" onClick={() => chooseAudience('trainer')}><UserRound /><span><b>개인 트레이너</b>TRAINER OS 진단</span><ArrowRight /></button>
          <small>답변과 점수는 결과 저장에 동의하기 전까지 브라우저 안에서만 계산됩니다.</small>
        </div>
      )}

      {audience && !result && question && (
        <div className="question-panel">
          <div className="question-progress"><span>{audience === 'owner' ? 'OWNER OS' : 'TRAINER OS'}</span><b>{currentIndex + 1} / {questions.length}</b><div><i style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} /></div></div>
          <p className="question-category">{question.category.toUpperCase()}</p>
          <h3>{question.prompt}</h3>
          <p className="question-help">{question.help}</p>
          <div className="answer-options">
            {answerOptions.map((option) => (
              <button className={answers[question.id] === option.score ? 'is-selected' : ''} type="button" key={option.score} onClick={() => chooseAnswer(option.score)} aria-label={option.label} aria-pressed={answers[question.id] === option.score}>
                <span className="option-check">{answers[question.id] === option.score ? <Check size={16} /> : option.score / 5 + 1}</span>
                <b>{option.label}</b><small>{option.description}</small>
              </button>
            ))}
          </div>
          {questionError && <p className="form-alert" role="alert">{questionError}</p>}
          <div className="question-actions">
            <button className="text-button" type="button" onClick={() => currentIndex === 0 ? setAudience(null) : setCurrentIndex((index) => index - 1)}><ArrowLeft size={16} /> 이전</button>
            <button className="button button-accent" type="button" onClick={moveNext}>{currentIndex === questions.length - 1 ? '결과 보기' : '다음'} <ArrowRight size={17} /></button>
          </div>
        </div>
      )}

      {audience && result && (
        <div className="result-layout">
          <DiagnosticResult result={result} onReset={reset} />
          <form className="lead-form" onSubmit={handleSubmit} noValidate>
            <p className="eyebrow blue">SAVE & CONNECT</p>
            <h3>결과를 저장하고<br />상담으로 연결하세요.</h3>
            <p>이 단계는 선택입니다. 동의한 정보만 1년간 저장합니다.</p>
            <label>이름<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" /></label>
            <label>연락처<input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" /></label>
            <label className="honeypot" aria-hidden="true">웹사이트<input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" /></label>
            <PrivacyPanel requiredConsent={requiredConsent} marketingConsent={marketingConsent} onRequiredConsentChange={setRequiredConsent} onMarketingConsentChange={setMarketingConsent} />
            <button className="button button-blue" type="submit" disabled={submitState === 'submitting'}>{submitState === 'submitting' ? '안전하게 저장 중…' : '진단 결과 저장하고 상담 연결'}</button>
            {submitMessage && <p className={`submit-message ${submitState}`} role="alert">{submitMessage}</p>}
          </form>
        </div>
      )}
    </section>
  )
}
