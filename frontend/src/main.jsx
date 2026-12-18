import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ServerUnavailable from './Components/ServerUnavailable.jsx'
import { MAINTENANCE_MODE } from './config/maintenance.js'

const App = lazy(() => import('./App.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {MAINTENANCE_MODE ? (
      <ServerUnavailable />
    ) : (
      <Suspense fallback={<p role="status" className="p-6 text-center">Loading...</p>}>
        <App />
      </Suspense>
    )}
  </StrictMode>,
)
