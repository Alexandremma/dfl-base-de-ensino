import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { HomePage } from '@/pages/HomePage'
import { LessonPage } from '@/pages/LessonPage'
import { ModulePage } from '@/pages/ModulePage'
import { ModulesPage } from '@/pages/ModulesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SearchPage } from '@/pages/SearchPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="modulos" element={<ModulesPage />} />
          <Route path="modulos/:moduleSlug" element={<ModulePage />} />
          <Route path="modulos/:moduleSlug/:lessonSlug" element={<LessonPage />} />
          <Route path="busca" element={<SearchPage />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
