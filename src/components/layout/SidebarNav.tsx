import { NavLink } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { ROUTES } from '@/constants/app'
import { useModulesQuery } from '@/hooks/useContentQueries'
import { cn } from '@/lib/utils'

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { data: modules = [], isLoading } = useModulesQuery()

  return (
    <nav className="space-y-4 overflow-y-auto pb-8">
      <div className="space-y-1">
        <NavLink
          to={ROUTES.home}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'block rounded-md px-2 py-1.5 text-sm hover:bg-accent',
              isActive && 'bg-accent font-medium',
            )
          }
        >
          Início
        </NavLink>
        <NavLink
          to={ROUTES.modules}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'block rounded-md px-2 py-1.5 text-sm hover:bg-accent',
              isActive && 'bg-accent font-medium',
            )
          }
        >
          Todos os módulos
        </NavLink>
      </div>

      {isLoading ? (
        <p className="px-2 text-sm text-muted-foreground">Carregando trilha...</p>
      ) : (
        modules.map((module) => (
          <div key={module.id} className="space-y-1">
            <NavLink
              to={ROUTES.module(module.slug)}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'flex items-start gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent',
                  isActive && 'bg-accent',
                )
              }
            >
              <BookOpen className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
              <span>
                M{module.order} · {module.title}
              </span>
            </NavLink>
            <ul className="ml-2 space-y-0.5 border-l border-border pl-3">
              {module.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <NavLink
                    to={ROUTES.lesson(module.slug, lesson.slug)}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground',
                        isActive && 'bg-accent font-medium text-foreground',
                      )
                    }
                  >
                    {module.order}.{lesson.order} {lesson.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </nav>
  )
}
