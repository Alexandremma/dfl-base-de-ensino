import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { ROUTES } from '@/constants/app'
import { useSearchQuery } from '@/hooks/useContentQueries'

export function SearchPage() {
  const [term, setTerm] = useState('')
  const { data = [], isFetching } = useSearchQuery(term)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Buscar conteúdo</h1>
        <p className="text-muted-foreground">
          Encontre lições por título, tema ou trecho. Também funciona com Ctrl+K em qualquer página.
        </p>
      </div>
      <Input
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Ex.: Estante, carrinho, RLS, useState..."
        autoFocus
      />
      <div className="space-y-2">
        {term.trim().length < 2 ? (
          <p className="text-sm text-muted-foreground">Digite pelo menos 2 caracteres.</p>
        ) : isFetching ? (
          <p className="text-sm text-muted-foreground">Buscando...</p>
        ) : data.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma lição encontrada.</p>
        ) : (
          data.map((result) => (
            <Link
              key={`${result.moduleSlug}-${result.lessonSlug}`}
              to={ROUTES.lesson(result.moduleSlug, result.lessonSlug)}
              className="block rounded-xl border border-border p-4 hover:border-primary/40"
            >
              <p className="font-medium">{result.lessonTitle}</p>
              <p className="text-sm text-muted-foreground">
                {result.moduleTitle} · {result.summary}
              </p>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
