import { motion, useReducedMotion } from 'motion/react'
import sohoSpeaker from '../assets/cutouts/soho-speaker-transparent.png'

export function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="about section-light" id="about" aria-labelledby="about-title">
      <div className="about-mark" aria-hidden="true">PB</div>
      <div className="section-heading"><p className="eyebrow blue">WHY PARK BUJANG</p><h2 id="about-title">피트니스 현장에서<br />시스템을 만들었습니다.</h2></div>
      <motion.img
        className="portrait-cutout section-cutout about-cutout"
        src={sohoSpeaker}
        alt="마케팅 강의를 진행하는 박부장"
        loading="lazy"
        decoding="async"
        initial={reduceMotion ? false : { y: 28 }}
        whileInView={reduceMotion ? undefined : { y: 0 }}
        viewport={{ once: true, amount: .2 }}
        transition={{ duration: .72, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <div className="about-story"><p>운동 지도만 잘하면 될 줄 알았습니다. 하지만 센터를 운영하려면 검색, 광고, 당근, 상담, 예약, CRM, 직원, 고객관리까지 하나의 흐름으로 연결해야 했습니다.</p><p>현장에서 필요한 문구와 키워드, 예약 안내, 체험단 가이드, 상담 프로세스를 하나씩 만들면서 알게 됐습니다.</p><blockquote>“피트니스 사업은 운동만 잘해서 운영되는 것이 아니라, 고객이 이동하는 시스템으로 운영됩니다.”</blockquote><p>박부장은 그 현장 경험을 다른 센터 대표와 트레이너가 실행할 수 있는 FITNESS GROWTH OS로 정리합니다.</p></div>
    </section>
  )
}
