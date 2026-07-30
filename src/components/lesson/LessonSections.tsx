import type { ReactNode } from 'react'
import { AlertTriangle, GitMerge, Info, Lightbulb } from 'lucide-react'
import { CodeBlock } from '@/components/lesson/CodeBlock'
import { Badge } from '@/components/ui/badge'
import { CalloutVariant } from '@/enums/content'
import type { LessonSection } from '@/types/content'
import { cn } from '@/lib/utils'

function renderInline(text: string): ReactNode[] {
  // Bold **...** and inline code `...` (order: split code first so ** inside code stays literal).
  return text.split(/(`[^`]+`)/g).flatMap((chunk, chunkIndex) => {
    if (chunk.startsWith('`') && chunk.endsWith('`') && chunk.length > 2) {
      return (
        <code
          key={`code-${chunkIndex}`}
          className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
        >
          {chunk.slice(1, -1)}
        </code>
      )
    }

    return chunk.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`b-${chunkIndex}-${partIndex}`}>{part.slice(2, -2)}</strong>
        )
      }
      return <span key={`t-${chunkIndex}-${partIndex}`}>{part}</span>
    })
  })
}

function isOrderedItem(line: string) {
  return /^\d+\.\s+/.test(line)
}

function isUnorderedItem(line: string) {
  return /^[-*]\s+/.test(line)
}

function isTableRow(line: string) {
  const trimmed = line.trim()
  return trimmed.startsWith('|') && trimmed.endsWith('|')
}

function isTableSeparator(line: string) {
  const trimmed = line.trim()
  return /^\|?[\s:|-]+\|[\s:|-]*\|?$/.test(trimmed) && /---/.test(trimmed)
}

function parseTableCells(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((cell) => cell.trim())
}

function isMarkdownTable(lines: string[]) {
  if (lines.length < 2) return false
  if (!lines.every(isTableRow)) return false
  return lines.slice(1).some(isTableSeparator)
}

function renderMarkdownTable(lines: string[], key: string) {
  const rowLines = lines.filter((line) => !isTableSeparator(line))
  if (rowLines.length === 0) return null

  const [headerLine, ...bodyLines] = rowLines
  const headers = parseTableCells(headerLine)
  const rows = bodyLines.map(parseTableCells)

  return (
    <div key={key} className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
        <thead className="bg-muted/60">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="border-b border-border px-3 py-2 font-semibold text-foreground"
              >
                {renderInline(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, rowIndex) => (
            <tr key={`row-${rowIndex}`} className="odd:bg-background even:bg-muted/20">
              {cells.map((cell, cellIndex) => (
                <td
                  key={`cell-${rowIndex}-${cellIndex}`}
                  className="border-b border-border/70 px-3 py-2 align-top text-foreground/90"
                >
                  {renderInline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Renderiza parágrafos, listas, tabelas Markdown, code fences e inline code. */
function renderRichContent(content: string) {
  const segments: Array<{ kind: 'text'; value: string } | { kind: 'code'; language: string; value: string }> =
    []
  const fenceRegex = /```(\w*)\r?\n([\s\S]*?)```/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: content.slice(lastIndex, match.index) })
    }
    segments.push({
      kind: 'code',
      language: match[1] || 'text',
      value: match[2].replace(/\n$/, ''),
    })
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < content.length) {
    segments.push({ kind: 'text', value: content.slice(lastIndex) })
  }

  if (segments.length === 0) {
    segments.push({ kind: 'text', value: content })
  }

  return segments.flatMap((segment, segmentIndex) => {
    if (segment.kind === 'code') {
      return (
        <CodeBlock
          key={`fence-${segmentIndex}`}
          language={segment.language}
          code={segment.value}
        />
      )
    }

    const blocks = segment.value.split('\n\n').filter((block) => block.trim().length > 0)

    return blocks.map((block, blockIndex) => {
      const key = `seg-${segmentIndex}-block-${blockIndex}`
      const lines = block.split('\n').map((line) => line.trimEnd())
      const nonEmpty = lines.filter((line) => line.trim().length > 0)

      if (isMarkdownTable(nonEmpty)) {
        return renderMarkdownTable(nonEmpty, key)
      }

      if (nonEmpty.length > 0 && nonEmpty.every(isOrderedItem)) {
        return (
          <ol
            key={key}
            className="list-decimal space-y-2 pl-5 text-base leading-7 text-foreground/90"
          >
            {nonEmpty.map((line, lineIndex) => (
              <li key={`${key}-ol-${lineIndex}`}>
                {renderInline(line.replace(/^\d+\.\s+/, ''))}
              </li>
            ))}
          </ol>
        )
      }

      if (nonEmpty.length > 0 && nonEmpty.every(isUnorderedItem)) {
        return (
          <ul
            key={key}
            className="list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90"
          >
            {nonEmpty.map((line, lineIndex) => (
              <li key={`${key}-ul-${lineIndex}`}>
                {renderInline(line.replace(/^[-*]\s+/, ''))}
              </li>
            ))}
          </ul>
        )
      }

      return (
        <p key={key} className="whitespace-pre-line text-base leading-7 text-foreground/90">
          {renderInline(block)}
        </p>
      )
    })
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
