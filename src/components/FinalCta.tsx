import { ArrowUpRight } from 'lucide-react'

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <p className="eyebrow">NEXT ACTION</p>
      <h2 id="final-cta-title">지금 하는 마케팅을<br /><em>하나의 시스템으로.</em></h2>
      <p>피트니스 마케팅을 더 많이 하는 법보다, 고객 유입부터 재등록까지 연결하는 법을 배워보세요.</p>
      <a className="button button-accent" href="https://naver.me/5ajgXgSg" target="_blank" rel="noreferrer">박부장 마케팅 교육 참가 신청 <ArrowUpRight size={19} /></a>
    </section>
  )
}
