import { ArrowDown, ArrowUpRight, AtSign, Camera, FileText, MapPin, MessageCircle, Presentation } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { growthLoop } from '../app/content'
import profileImage from '../assets/cutouts/park-bujang-hero-transparent.png'

const marketingPlatforms = [
  { name: '마케팅 툴 교육', role: '실전 운영 설계', icon: Presentation, featured: true },
  { name: '블로그', role: '콘텐츠 검색', icon: FileText },
  { name: '네이버 플레이스', role: '지역 발견', icon: MapPin },
  { name: '당근', role: '로컬 소식', icon: MessageCircle },
  { name: 'Threads', role: '대화 유입', icon: AtSign },
  { name: 'Instagram', role: '비주얼 신뢰', icon: Camera },
]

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
      <motion.div className="hero-visual" {...enter(.48)}>
        <div className="hero-halo" aria-hidden="true" />
        <img
          className="portrait-cutout hero-cutout"
          src={profileImage}
          alt="박부장 피트니스 마케팅 교육자 프로필"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-person-label">
          <span>PARK BUJANG / FITNESS BUSINESS OPERATOR</span>
          <strong>현장 기반 운영자 · 마케팅 교육자</strong>
          <small>센터 운영 · 트레이너 마케팅 · 시스템 교육</small>
        </div>
        <div className="hero-platform-map">
          <div className="platform-map-title" aria-hidden="true"><span>MARKETING PLATFORM MAP</span><b>06 MODULES</b></div>
          <ul aria-label="박부장 마케팅 플랫폼 운영 범위">
            {marketingPlatforms.map(({ name, role, icon: Icon, featured }, index) => (
              <li key={name} className={featured ? 'is-featured' : undefined}>
                <span><Icon size={15} strokeWidth={1.8} /></span>
                <div><b>{name}</b><small>{role}</small></div>
                <em>{String(index + 1).padStart(2, '0')}</em>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-system" aria-label="FITNESS GROWTH LOOP 요약">
          <div className="system-top"><span>FITNESS GROWTH LOOP</span><b>OS / 01</b></div>
          <ol>
            {growthLoop.map((step, index) => (
              <li key={step.key}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><b>{step.key}</b><small>{step.title}</small></div>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
      <div className="hero-index" aria-hidden="true">PARK<br />BUJANG</div>
    </section>
  )
}
