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
import { Diagnostic } from '../features/diagnostic/Diagnostic'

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
        <Diagnostic />
        <Programs />
        <About />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
