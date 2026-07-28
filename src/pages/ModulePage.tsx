import { Link, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ROUTES } from '@/constants/app'
import { useModuleQuery } from '@/hooks/useContentQueries'

export function ModulePage() {
  const { moduleSlug = '' } = useParams()
  const { data: module, isLoading, isError } = useModuleQuery(moduleSlug)

  if (isLoading) return <p className="text-sm text-muted-foreground">Carregando módulo...</p>
  if (isError || !module) {
    return <p className="text-sm text-destructive">Módulo não encontrado.</p>
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Badge>Módulo {module.order}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight">{module.title}</h1>
        <p className="max-w-2xl text-muted-foreground">{module.description}</p>
        <p className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm">
          <strong>Milestone:</strong> {module.milestone}
        </p>
      </div>

      <div className="grid gap-3">
        {module.lessons.map((lesson) => (
          <Link key={lesson.id} to={ROUTES.lesson(module.slug, lesson.slug)}>
            <Card className="transition-colors hover:border-primary/40">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-transparent">
                    {module.order}.{lesson.order}
                  </Badge>
                  <Badge className="bg-transparent">{lesson.estimatedMinutes} min</Badge>
                  <Badge className="bg-transparent">{lesson.level}</Badge>
                </div>
                <CardTitle className="text-lg">{lesson.title}</CardTitle>
                <CardDescription>{lesson.summary}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
