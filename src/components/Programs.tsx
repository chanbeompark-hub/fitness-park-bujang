import { motion, useReducedMotion } from 'motion/react'
import leadershipPresenter from '../assets/cutouts/leadership-presenter-transparent.png'

const programs = [
  { name: 'OWNER OS', audience: '센터 대표·운영자', outcome: '고객 유입부터 상담·등록·CRM·재등록까지 센터의 성장 시스템을 설계합니다.', modules: ['현황 진단', '지역 고객 유입', '상담 전환', 'CRM·재등록', '운영 KPI'] },
  { name: 'TRAINER OS', audience: '개인 트레이너', outcome: '전문성을 콘텐츠로 만들고 회원 모집·상담·재등록으로 연결하는 개인 마케팅 시스템을 설계합니다.', modules: ['개인 포지셔닝', '콘텐츠 구조', '멀티채널 유입', '상담 제안', '소개·재등록'] },
]

export function Programs() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="programs" id="programs" aria-labelledby="programs-title">
      <div className="section-heading on-dark"><p className="eyebrow">EDUCATION PROGRAM</p><h2 id="programs-title">강의가 아니라<br />운영할 수 있는 능력을.</h2></div>
      <motion.img
        className="portrait-cutout section-cutout program-cutout"
        src={leadershipPresenter}
        alt="관리자 리딩 교육을 진행하는 강사"
        loading="lazy"
        decoding="async"
        initial={reduceMotion ? false : { x: 34 }}
        whileInView={reduceMotion ? undefined : { x: 0 }}
        viewport={{ once: true, amount: .18 }}
        transition={{ duration: .7, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <div className="program-list">
        {programs.map((program, index) => <article key={program.name}><span>0{index + 1} / {program.audience}</span><h3>{program.name}</h3><p>{program.outcome}</p><ol>{program.modules.map((module, moduleIndex) => <li key={module}><b>{String(moduleIndex + 1).padStart(2, '0')}</b>{module}</li>)}</ol></article>)}
      </div>
    </section>
  )
}
