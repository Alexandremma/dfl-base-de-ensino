import type { ReactNode } from 'react'
import { AlertTriangle, GitMerge, Info, Lightbulb } from 'lucide-react'
import { CodeBlock } from '@/components/lesson/CodeBlock'
import { Badge } from '@/components/ui/badge'
import { CalloutVariant } from '@/enums/content'
import type { LessonSection } from '@/types/content'
import { cn } from '@/lib/utils'

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    return <span key={index}>{part}</span>
  })
}

function isOrderedItem(line: string) {
  return /^\d+\.\s+/.test(line)
}

function isUnorderedItem(line: string) {
  return /^[-*]\s+/.test(line)
}

/** Renderiza parágrafos, listas numeradas e bullets — essencial para exemplos passo a passo. */
function renderRichContent(content: string) {
  const blocks = content.split('\n\n').filter((block) => block.trim().length > 0)

  return blocks.map((block, blockIndex) => {
    const lines = block.split('\n').map((line) => line.trimEnd())
    const nonEmpty = lines.filter((line) => line.trim().length > 0)

    if (nonEmpty.length > 0 && nonEmpty.every(isOrderedItem)) {
      return (
        <ol
          key={`ol-${blockIndex}`}
          className="list-decimal space-y-2 pl-5 text-base leading-7 text-foreground/90"
        >
          {nonEmpty.map((line) => (
            <li key={line}>{renderInline(line.replace(/^\d+\.\s+/, ''))}</li>
          ))}
        </ol>
      )
    }

    if (nonEmpty.length > 0 && nonEmpty.every(isUnorderedItem)) {
      return (
        <ul
          key={`ul-${blockIndex}`}
          className="list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90"
        >
          {nonEmpty.map((line) => (
            <li key={line}>{renderInline(line.replace(/^[-*]\s+/, ''))}</li>
          ))}
        </ul>
      )
    }

    return (
      <p
        key={`p-${blockIndex}`}
        className="whitespace-pre-line text-base leading-7 text-foreground/90"
      >
        {renderInline(block)}
      </p>
    )
  })
}

export function TheorySection({ section }: { section: LessonSection }) {
  return (
    <section className="space-y-4">
      {section.title ? (
        <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
      ) : null}
      <div className="space-y-3">{renderRichContent(section.content)}</div>
      {section.code?.map((block) => (
        <CodeBlock
          key={`${block.language}-${block.caption ?? ''}-${block.code.slice(0, 24)}`}
          {...block}
        />
      ))}
    </section>
  )
}

export function RealExampleSection({ section }: { section: LessonSection }) {
  return (
    <section className="space-y-4 rounded-xl border border-accent/40 bg-accent/10 p-5">
      <div className="flex items-center gap-2 text-accent-foreground">
        <Lightbulb className="size-4 shrink-0" />
        <h2 className="text-lg font-semibold">
          {section.title ?? 'Exemplo real — Estante (passo a passo)'}
        </h2>
      </div>
      <div className="space-y-3">{renderRichContent(section.content)}</div>
      {section.code?.map((block) => (
        <CodeBlock
          key={`${block.language}-${block.caption ?? ''}-${block.code.slice(0, 24)}`}
          {...block}
        />
      ))}
    </section>
  )
}

/** Ponte didática: mostra conhecimentos anteriores conversando na Estante. */
export function IntegrationSection({ section }: { section: LessonSection }) {
  return (
    <section className="space-y-4 rounded-xl border border-primary/35 bg-primary/5 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-primary">
          <GitMerge className="size-4 shrink-0" />
          <h2 className="text-lg font-semibold">
            {section.title ?? 'Integrando o que você já sabe'}
          </h2>
        </div>
        {section.integrates && section.integrates.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {section.integrates.map((item) => (
              <Badge key={item} className="bg-primary/10 text-primary">
                {item}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
      <p className="text-sm text-muted-foreground">
        Aqui os assuntos deixam de ser “caixas separadas” e aparecem juntos na Estante — do jeito
        que você vai usar no dia a dia.
      </p>
      <div className="space-y-3">{renderRichContent(section.content)}</div>
      {section.code?.map((block) => (
        <CodeBlock
          key={`${block.language}-${block.caption ?? ''}-${block.code.slice(0, 24)}`}
          {...block}
        />
      ))}
    </section>
  )
}

const calloutStyles = {
  [CalloutVariant.Tip]: {
    icon: Lightbulb,
    className: 'border-emerald-500/30 bg-emerald-500/10',
  },
  [CalloutVariant.Warning]: {
    icon: AlertTriangle,
    className: 'border-amber-500/30 bg-amber-500/10',
  },
  [CalloutVariant.Concept]: {
    icon: Info,
    className: 'border-sky-500/30 bg-sky-500/10',
  },
}

export function CalloutSection({ section }: { section: LessonSection }) {
  const variant = section.calloutVariant ?? CalloutVariant.Tip
  const style = calloutStyles[variant]
  const Icon = style.icon

  return (
    <aside className={cn('space-y-2 rounded-xl border p-4', style.className)}>
      <div className="flex items-center gap-2 font-medium">
        <Icon className="size-4 shrink-0" />
        <span>{section.title ?? 'Callout'}</span>
      </div>
      <div className="space-y-2 text-sm leading-6">{renderRichContent(section.content)}</div>
    </aside>
  )
}
