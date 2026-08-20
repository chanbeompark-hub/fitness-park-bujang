import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { growthLoop } from '../app/content'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">FITNESS BUSINESS OPERATOR</p>
        <h1>피트니스 사업을<br /><em>감이 아니라</em><br />시스템으로.</h1>
        <p className="hero-lead">센터 운영부터 트레이너 개인 마케팅까지. 고객이 들어오고, 등록하고, 오래 남는 성장 구조를 만듭니다.</p>
        <div className="hero-actions">
          <a className="button button-accent" href="#diagnostic">무료 성장 진단 <ArrowUpRight size={18} /></a>
          <a className="button button-ghost" href="#cases">구축 사례 보기 <ArrowDown size={18} /></a>
        </div>
      </div>
      <div className="hero-system" aria-label="FITNESS GROWTH LOOP 요약">
        <div className="system-top"><span>FITNESS GROWTH</span><b>OS / 01</b></div>
        <ol>
          {growthLoop.map((step, index) => (
            <li key={step.key}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><b>{step.key}</b><small>{step.title}</small></div>
            </li>
          ))}
        </ol>
        <p>유입에서 소개까지 끊기지 않는 하나의 운영 체계</p>
      </div>
      <div className="hero-index" aria-hidden="true">PARK<br />BUJANG</div>
    </section>
  )
}
