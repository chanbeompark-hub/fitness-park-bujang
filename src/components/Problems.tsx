const problems = [
  '광고비는 쓰는데 문의 출처를 모른다',
  '문의는 오지만 상담과 등록이 연결되지 않는다',
  '콘텐츠를 만들지만 성과 기준이 없다',
  '회원 관리가 담당자의 기억에 의존한다',
  '대표가 빠지면 운영 품질이 달라진다',
]

export function Problems() {
  return (
    <section className="problems section-light" aria-labelledby="problems-title">
      <div className="section-heading">
        <p className="eyebrow blue">SYSTEM BEFORE MORE</p>
        <h2 id="problems-title">마케팅을 더 하기 전에<br />연결부터 확인해야 합니다.</h2>
      </div>
      <div className="problem-list">
        {problems.map((problem, index) => <p key={problem}><span>{String(index + 1).padStart(2, '0')}</span>{problem}</p>)}
      </div>
      <p className="problem-statement">플랫폼이 부족한 것이 아니라, 고객이 이동하는 구조가 연결되지 않았기 때문일 수 있습니다.</p>
    </section>
  )
}
