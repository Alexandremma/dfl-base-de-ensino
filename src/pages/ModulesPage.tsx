import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ROUTES } from '@/constants/app'
import { useModulesQuery } from '@/hooks/useContentQueries'

export function ModulesPage() {
  const { data: modules = [], isLoading, isError } = useModulesQuery()

  if (isLoading) return <p className="text-sm text-muted-foreground">Carregando módulos...</p>
  if (isError) return <p className="text-sm text-destructive">Erro ao carregar módulos.</p>

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Módulos</h1>
        <p className="max-w-2xl text-muted-foreground">
          Progressão completa da trilha. Os exemplos práticos evoluem a Estante módulo a módulo.
        </p>
      </div>
      <div className="grid gap-3">
        {modules.map((module) => (
          <Link key={module.id} to={ROUTES.module(module.slug)}>
            <Card className="transition-colors hover:border-primary/40">
              <CardHeader className="gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>M{module.order}</Badge>
                  <Badge className="bg-transparent">{module.lessons.length} lições</Badge>
                </div>
                <CardTitle>{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
                <p className="text-xs text-muted-foreground">
                  Milestone: {module.milestone}
                </p>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
