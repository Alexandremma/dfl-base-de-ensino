import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/app'
import type { Reference } from '@/types/content'

export function ReferenceList({ references }: { references: Reference[] }) {
  if (references.length === 0) return null

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Referências oficiais</h2>
      <ul className="space-y-2">
        {references.map((reference) => (
          <li key={reference.url}>
            <a
              href={reference.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <ExternalLink className="size-3.5" />
              <span>
                {reference.label}{' '}
                <span className="text-muted-foreground">({reference.source})</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

type NavLink = {
  moduleSlug: string
  lessonSlug: string
  title: string
}

export function LessonNav({
  previous,
  next,
}: {
  previous?: NavLink
  next?: NavLink
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
      {previous ? (
        <Button asChild variant="outline" className="justify-start">
          <Link to={ROUTES.lesson(previous.moduleSlug, previous.lessonSlug)}>
            <ArrowLeft className="size-4" />
            <span className="truncate">{previous.title}</span>
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {next ? (
        <Button asChild className="justify-end">
          <Link to={ROUTES.lesson(next.moduleSlug, next.lessonSlug)}>
            <span className="truncate">{next.title}</span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      ) : null}
    </div>
  )
}
