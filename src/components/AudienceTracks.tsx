import { ArrowUpRight, Building2, UserRound } from 'lucide-react'

export function AudienceTracks() {
  return (
    <section className="tracks" id="tracks" aria-labelledby="tracks-title">
      <div className="section-heading on-dark">
        <p className="eyebrow">TWO GROWTH TRACKS</p>
        <h2 id="tracks-title">누구의 성장을<br />설계하고 있나요?</h2>
      </div>
      <article className="track track-owner">
        <div className="track-icon"><Building2 /></div><span>센터 대표·운영자</span><h3>OWNER OS</h3>
        <p>대표가 현장에 계속 매달리지 않아도 고객 유입·상담·회원관리가 이어지는 센터 운영 시스템</p>
        <ul><li>지역 고객 유입</li><li>상담·등록 표준화</li><li>CRM·재등록</li><li>직원 운영 기준</li></ul>
        <a href="#diagnostic">대표 진단 시작 <ArrowUpRight size={17} /></a>
      </article>
      <article className="track track-trainer">
        <div className="track-icon"><UserRound /></div><span>개인 트레이너</span><h3>TRAINER OS</h3>
        <p>한 플랫폼에만 의존하지 않고 전문성을 콘텐츠로 만들고 상담·등록·재등록으로 연결하는 개인 마케팅 시스템</p>
        <ul><li>개인 포지셔닝</li><li>콘텐츠 시스템</li><li>상담 전환</li><li>재등록·소개</li></ul>
        <a href="#diagnostic">트레이너 진단 시작 <ArrowUpRight size={17} /></a>
      </article>
    </section>
  )
}
