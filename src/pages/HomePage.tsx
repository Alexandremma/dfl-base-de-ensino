import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Layers, ShoppingBag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { APP_NAME, EXAMPLE_APP, ROUTES } from '@/constants/app'
import { useModulesQuery, useTrackQuery } from '@/hooks/useContentQueries'

export function HomePage() {
  const { data: track } = useTrackQuery()
  const { data: modules = [], isLoading } = useModulesQuery()
  const firstLesson = modules[0]?.lessons[0]

  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <Badge className="w-fit">Trilha profissional · teoria + prática</Badge>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {APP_NAME}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {track?.description ??
            'Do Git ao Supabase, com conteúdo progressivo e exemplos ancorados em um mesmo produto.'}
        </p>
        <div className="flex flex-wrap gap-3">
          {firstLesson ? (
            <Button asChild>
              <Link to={ROUTES.lesson(modules[0].slug, firstLesson.slug)}>
                Começar pela primeira lição
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          ) : null}
          <Button asChild variant="outline">
            <Link to={ROUTES.modules}>Ver todos os módulos</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <ShoppingBag className="mb-2 size-5 text-primary" />
            <CardTitle className="text-base">{EXAMPLE_APP.name}</CardTitle>
            <CardDescription>{EXAMPLE_APP.tagline}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm leading-6 text-muted-foreground">
            {EXAMPLE_APP.description}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <BookOpen className="mb-2 size-5 text-primary" />
            <CardTitle className="text-base">1 conteúdo por página</CardTitle>
            <CardDescription>Teoria oficial · exemplo real · exercícios</CardDescription>
          </CardHeader>
          <CardContent className="text-sm leading-6 text-muted-foreground">
            Cada lição traz fontes oficiais, um pedaço da Estante e exercícios interativos ou
            propostos no seu repositório.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Layers className="mb-2 size-5 text-primary" />
            <CardTitle className="text-base">Arquitetura de mercado</CardTitle>
            <CardDescription>services · hooks · components · types</CardDescription>
          </CardHeader>
          <CardContent className="text-sm leading-6 text-muted-foreground">
            Esta própria app usa as camadas que você vai aprender — e serve de estudo de caso no
            Módulo 8.
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-xl font-semibold">Módulos da trilha</h2>
          <Link to={ROUTES.modules} className="text-sm text-primary hover:underline">
            Ver todos
          </Link>
        </div>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Carregando módulos...</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {modules.map((module) => (
              <Link key={module.id} to={ROUTES.module(module.slug)}>
                <Card className="h-full transition-colors hover:border-primary/40">
                  <CardHeader>
                    <Badge className="w-fit">M{module.order}</Badge>
                    <CardTitle className="text-base">{module.title}</CardTitle>
                    <CardDescription>
                      {module.lessons.length} lições · {module.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
