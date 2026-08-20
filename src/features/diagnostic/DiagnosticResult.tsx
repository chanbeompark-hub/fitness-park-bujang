import { RotateCcw } from 'lucide-react'
import { categoryDescriptions } from '../../app/content'
import { CATEGORY_LABELS, CATEGORY_ORDER, type DiagnosticResult as Result } from './model'

const stageLabels: Record<Result['stage'], string> = {
  foundation: '운영 구조 구축 단계',
  systemizing: '부분 시스템화 단계',
  optimizing: '성장 최적화 단계',
  scaling: '확장·스케일 단계',
}

type DiagnosticResultProps = {
  result: Result
  onReset: () => void
}

export function DiagnosticResult({ result, onReset }: DiagnosticResultProps) {
  return (
    <div className="diagnostic-result">
      <div className="score-panel">
        <p>FITNESS BUSINESS SCORE</p>
        <h3>{result.totalScore}점 <span>/ 100</span></h3>
        <b>{stageLabels[result.stage]}</b>
        <small>현재 시스템의 완성도를 판단하는 참고 진단입니다.</small>
      </div>
      <div className="category-bars" aria-label="영역별 진단 점수">
        {CATEGORY_ORDER.map((category) => (
          <div key={category} className={category === result.weakestCategory ? 'is-weakest' : ''}>
            <span>{CATEGORY_LABELS[category]}</span>
            <div className="bar-track"><i style={{ width: `${result.categoryScores[category] * 5}%` }} /></div>
            <b>{result.categoryScores[category]}/20</b>
          </div>
        ))}
      </div>
      <div className="priority-panel">
        <p className="eyebrow blue">FIRST PRIORITY</p>
        <h4>먼저 개선할 영역은<br />‘{CATEGORY_LABELS[result.weakestCategory]}’입니다.</h4>
        <p>{categoryDescriptions[result.weakestCategory]}</p>
        <ol>{result.recommendations.map((recommendation) => <li key={recommendation}>{recommendation}</li>)}</ol>
      </div>
      <p className="anonymous-note">개인정보 없이도 위 결과를 확인할 수 있습니다. 아래 정보 저장과 상담 연결은 원하는 경우에만 진행하세요.</p>
      <button className="text-button" type="button" onClick={onReset}><RotateCcw size={16} /> 진단 다시 시작</button>
    </div>
  )
}
