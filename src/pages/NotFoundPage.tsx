import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/app'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-start justify-center gap-4">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="text-muted-foreground">
        Esse caminho não existe na trilha. Volte ao início ou explore os módulos.
      </p>
      <div className="flex gap-2">
        <Button asChild>
          <Link to={ROUTES.home}>Ir para o início</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to={ROUTES.modules}>Ver módulos</Link>
        </Button>
      </div>
    </div>
  )
}
