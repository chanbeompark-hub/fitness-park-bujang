import { growthLoop } from '../app/content'

export function GrowthLoop() {
  return (
    <section className="growth-loop section-light" id="framework" aria-labelledby="loop-title">
      <div className="section-heading">
        <p className="eyebrow blue">FITNESS GROWTH LOOP</p>
        <h2 id="loop-title">고객 한 명의 이동을<br />끝까지 연결합니다.</h2>
        <p>고객을 데려오는 방법만 가르치지 않습니다. 고객이 들어오고, 등록하고, 오래 남고, 다시 새로운 고객을 데려오는 구조를 만듭니다.</p>
      </div>
      <ol className="loop-path">
        {growthLoop.map((step, index) => (
          <li key={step.key}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <b>{step.key}</b><h3>{step.title}</h3><p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
