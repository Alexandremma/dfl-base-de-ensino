import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { ROUTES } from '@/constants/app'
import { useSearchQuery } from '@/hooks/useContentQueries'

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [term, setTerm] = useState('')
  const navigate = useNavigate()
  const { data = [], isFetching } = useSearchQuery(term)

  useEffect(() => {
    if (!open) setTerm('')
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        <DialogHeader className="border-b border-border p-4">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Search className="size-4" />
            Buscar conteúdo
          </DialogTitle>
          <DialogDescription>
            Digite pelo menos 2 caracteres. Ex.: Estante, useState, RLS.
          </DialogDescription>
        </DialogHeader>
        <div className="p-4">
          <Input
            autoFocus
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Buscar lições..."
          />
        </div>
        <div className="max-h-72 overflow-y-auto border-t border-border">
          {term.trim().length < 2 ? (
            <p className="p-4 text-sm text-muted-foreground">Comece a digitar para buscar.</p>
          ) : isFetching ? (
            <p className="p-4 text-sm text-muted-foreground">Buscando...</p>
          ) : data.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">Nenhuma lição encontrada.</p>
          ) : (
            <ul>
              {data.map((result) => (
                <li key={`${result.moduleSlug}-${result.lessonSlug}`}>
                  <button
                    type="button"
                    className="flex w-full flex-col gap-1 px-4 py-3 text-left hover:bg-accent/50"
                    onClick={() => {
                      onOpenChange(false)
                      navigate(ROUTES.lesson(result.moduleSlug, result.lessonSlug))
                    }}
                  >
                    <span className="text-sm font-medium">{result.lessonTitle}</span>
                    <span className="text-xs text-muted-foreground">
                      {result.moduleTitle} · {result.snippet}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          Ou abra a página completa em{' '}
          <Link
            to={ROUTES.search}
            className="text-primary hover:underline"
            onClick={() => onOpenChange(false)}
          >
            /busca
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  )
}
