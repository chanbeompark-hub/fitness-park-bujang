import { platformGroups } from '../app/content'

export function PlatformEcosystem() {
  return (
    <section className="ecosystem" aria-labelledby="ecosystem-title">
      <div className="section-heading on-dark">
        <p className="eyebrow">PLATFORM ECOSYSTEM</p>
        <h2 id="ecosystem-title">채널을 운영한 것이 아니라<br />고객 이동 구조를 구축했습니다.</h2>
      </div>
      <div className="ecosystem-map">
        {platformGroups.map((group) => (
          <article key={group.id} className={`ecosystem-node node-${group.id}`}>
            <div><span>{group.number}</span><b>{group.stage}</b></div>
            <h3>{group.title}</h3><p>{group.description}</p>
            <ul>{group.platforms.map((platform) => <li key={platform}>{platform}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
