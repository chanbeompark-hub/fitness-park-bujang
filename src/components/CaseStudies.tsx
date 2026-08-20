import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../app/content'

export function CaseStudies() {
  return (
    <section className="cases section-light" id="cases" aria-labelledby="cases-title">
      <div className="section-heading">
        <p className="eyebrow blue">SYSTEM BUILD INDEX</p>
        <h2 id="cases-title">말보다<br />구축한 것으로 증명합니다.</h2>
        <p>성과 수치를 만들지 않습니다. 실제로 어떤 문제를 보고 무엇을 구축했는지 보여드립니다.</p>
      </div>
      <div className="case-index">
        {caseStudies.map((item) => (
          <article key={item.index}>
            <div className="case-number"><span>{item.index}</span><small>마케팅 플랫폼 시스템 구축 사례</small></div>
            <h3>{item.title}</h3>
            <p className="case-problem">{item.problem}</p>
            <ul>{item.build.map((part) => <li key={part}>{part}</li>)}</ul>
            <p className="case-insight"><b>INSIGHT</b>{item.insight}</p>
            <ArrowUpRight className="case-arrow" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}
