import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { growthLoop } from '../app/content'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const enter = (delay: number) => reduceMotion ? {} : {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .62, delay, ease: [0.2, 0.8, 0.2, 1] as const },
  }

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.p className="eyebrow" {...enter(.08)}>FITNESS BUSINESS OPERATOR</motion.p>
        <motion.h1 {...enter(.18)}>피트니스 사업을<br /><em>감이 아니라</em><br />시스템으로.</motion.h1>
        <motion.p className="hero-lead" {...enter(.3)}>센터 운영부터 트레이너 개인 마케팅까지. 고객이 들어오고, 등록하고, 오래 남는 성장 구조를 만듭니다.</motion.p>
        <motion.div className="hero-actions" {...enter(.4)}>
          <a className="button button-accent" href="#diagnostic">무료 성장 진단 <ArrowUpRight size={18} /></a>
          <a className="button button-ghost" href="#cases">구축 사례 보기 <ArrowDown size={18} /></a>
        </motion.div>
      </div>
      <motion.div className="hero-system" aria-label="FITNESS GROWTH LOOP 요약" {...enter(.5)}>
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
      </motion.div>
      <div className="hero-index" aria-hidden="true">PARK<br />BUJANG</div>
    </section>
  )
}
