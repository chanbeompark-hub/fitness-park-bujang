import { About } from '../components/About'
import { AudienceTracks } from '../components/AudienceTracks'
import { CaseStudies } from '../components/CaseStudies'
import { FinalCta } from '../components/FinalCta'
import { GrowthLoop } from '../components/GrowthLoop'
import { Hero } from '../components/Hero'
import { PlatformEcosystem } from '../components/PlatformEcosystem'
import { Problems } from '../components/Problems'
import { Programs } from '../components/Programs'
import { Reveal } from '../components/Reveal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { Diagnostic } from '../features/diagnostic/Diagnostic'

export function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Reveal><Problems /></Reveal>
        <Reveal><AudienceTracks /></Reveal>
        <Reveal><GrowthLoop /></Reveal>
        <Reveal><PlatformEcosystem /></Reveal>
        <Reveal><CaseStudies /></Reveal>
        <Reveal><Diagnostic /></Reveal>
        <Reveal><Programs /></Reveal>
        <Reveal><About /></Reveal>
        <Reveal><FinalCta /></Reveal>
      </main>
      <SiteFooter />
    </>
  )
}
