import { ArrowUpRight } from 'lucide-react'
import { navItems } from '../app/content'

export function SiteHeader() {
  return (
    <header className="site-header" role="banner">
      <a className="brand" href="#top" aria-label="박부장 홈">박부장<span>.</span></a>
      <nav aria-label="주요 메뉴">
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-diagnostic" href="#diagnostic">무료 성장 진단 <ArrowUpRight size={16} /></a>
      <a className="mobile-menu" href="#diagnostic"><span>무료 진단</span><ArrowUpRight size={17} /></a>
    </header>
  )
}
