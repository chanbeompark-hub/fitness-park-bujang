import { About } from '../components/About'
import { AudienceTracks } from '../components/AudienceTracks'
import { CaseStudies } from '../components/CaseStudies'
import { FinalCta } from '../components/FinalCta'
import { GrowthLoop } from '../components/GrowthLoop'
import { Hero } from '../components/Hero'
import { PlatformEcosystem } from '../components/PlatformEcosystem'
import { Problems } from '../components/Problems'
import { Programs } from '../components/Programs'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problems />
        <AudienceTracks />
        <GrowthLoop />
        <PlatformEcosystem />
        <CaseStudies />
        <section className="diagnostic-placeholder" id="diagnostic" aria-labelledby="diagnostic-placeholder-title">
          <p className="eyebrow">FREE GROWTH DIAGNOSTIC</p>
          <h2 id="diagnostic-placeholder-title">지금 성장을 막는 구간부터 찾으세요.</h2>
        </section>
        <Programs />
        <About />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
