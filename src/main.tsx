import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { resolveView } from './viewMode'

// Each view is its own bundle, so the quick view never downloads the 3D and scroll engine.
const App = lazy(() => import('./App.tsx'))
const QuickMode = lazy(() => import('./quick/QuickMode.tsx'))
const MascotsPage = lazy(() => import('./mascots/MascotsPage.tsx'))
const ComingSoon = lazy(() => import('./soon/ComingSoon.tsx'))

const view = resolveView()
const View = { quick: QuickMode, mascots: MascotsPage, soon: ComingSoon, cinematic: App }[view]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <View />
    </Suspense>
  </StrictMode>,
)
