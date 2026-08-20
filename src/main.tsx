import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@sun-typeface/suit/fonts/variable/woff2/SUIT-Variable.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/responsive.css'
import './styles/motion.css'
import { App } from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
