import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import { routes } from './site.ts'

// Les pages légales (et le lecteur Markdown) ne se chargent que si on les ouvre.
const PrivacyPage = lazy(() => import('./pages/legal.tsx').then((m) => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/legal.tsx').then((m) => ({ default: m.TermsPage })))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={routes.home} element={<HomePage />} />
        <Route
          path={routes.privacy}
          element={
            <Suspense fallback={null}>
              <PrivacyPage />
            </Suspense>
          }
        />
        <Route
          path={routes.terms}
          element={
            <Suspense fallback={null}>
              <TermsPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
