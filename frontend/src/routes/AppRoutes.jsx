import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import AdminLayout from '../layouts/AdminLayout.jsx'
import PublicLayout from '../layouts/PublicLayout.jsx'
import AdminPage from '../pages/AdminPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

export default function AppRoutes() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    const main = document.getElementById('conteudo')
    const heading = main?.querySelector('h1')

    if (heading) {
      document.title = `${heading.textContent.trim()} | Catálogo Infantil`
    }

    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname
      main?.focus()
    }
  }, [pathname])

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminPage />} />
      </Route>
    </Routes>
  )
}
