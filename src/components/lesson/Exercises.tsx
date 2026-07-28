import { useState } from 'react'
import { CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { CodeExercise, ProposedExercise, QuizExercise } from '@/types/content'
import { cn } from '@/lib/utils'

export function QuizExerciseCard({ exercise }: { exercise: QuizExercise }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  const selectedOption = exercise.options.find((option) => option.id === selected)
  const isCorrect = selectedOption?.correct === true

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <p className="font-medium">{exercise.question}</p>
      <div className="space-y-2">
        {exercise.options.map((option) => {
          const showState = revealed && selected === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setSelected(option.id)
                setRevealed(false)
              }}
              className={cn(
                'flex w-full items-start gap-3 rounded-lg border border-border px-3 py-2 text-left text-sm transition-colors hover:bg-accent/40',
                selected === option.id && 'border-primary bg-primary/5',
                showState && isCorrect && 'border-emerald-500 bg-emerald-500/10',
                showState && !isCorrect && 'border-destructive bg-destructive/10',
              )}
            >
              <span className="mt-0.5 font-mono text-xs text-muted-foreground">
                {option.id.toUpperCase()}
              </span>
              <span>{option.text}</span>
            </button>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          disabled={!selected}
          onClick={() => setRevealed(true)}
        >
          Verificar
        </Button>
        {revealed ? (
          <span className={cn('text-sm', isCorrect ? 'text-emerald-600' : 'text-destructive')}>
            {isCorrect ? 'Correto!' : 'Ainda não — leia a explicação.'}
          </span>
        ) : null}
      </div>
      {revealed ? (
        <p className="rounded-lg bg-muted/60 p-3 text-sm leading-6 text-muted-foreground">
          {exercise.explanation}
        </p>
      ) : null}
    </div>
  )
}

export function CodeExerciseCard({ exercise }: { exercise: CodeExercise }) {
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<'idle' | 'ok' | 'error'>('idle')
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)

  function verify() {
    const normalized = answer.trim().toLowerCase()
    const expected = exercise.expectedAnswer.trim().toLowerCase()
    setFeedback(normalized === expected ? 'ok' : 'error')
  }

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <p className="font-medium">{exercise.statement}</p>
      <Input
        value={answer}
        onChange={(event) => {
          setAnswer(event.target.value)
          setFeedback('idle')
        }}
        placeholder="Digite sua resposta"
        className="font-mono"
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={verify}>
          Verificar
        </Button>
        {exercise.hint ? (
          <Button type="button" variant="outline" onClick={() => setShowHint((value) => !value)}>
            {showHint ? 'Ocultar dica' : 'Ver dica'}
          </Button>
        ) : null}
        <Button type="button" variant="ghost" onClick={() => setShowSolution((value) => !value)}>
          {showSolution ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          {showSolution ? 'Ocultar solução' : 'Ver solução'}
        </Button>
      </div>
      {feedback === 'ok' ? (
        <p className="text-sm text-emerald-600">Resposta correta.</p>
      ) : null}
      {feedback === 'error' ? (
        <p className="text-sm text-destructive">Ainda não — confira a dica ou a solução.</p>
      ) : null}
      {showHint && exercise.hint ? (
        <p className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">{exercise.hint}</p>
      ) : null}
      {showSolution ? (
        <pre className="overflow-x-auto rounded-lg bg-muted/60 p-3 text-sm leading-relaxed">
          <code>{exercise.solution}</code>
        </pre>
      ) : null}
    </div>
  )
}

export function ProposedExerciseCard({ exercise }: { exercise: ProposedExercise }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <p className="font-medium">{exercise.statement}</p>
      <ul className="space-y-2">
        {exercise.checklist.map((item, index) => {
          const done = checked[index] === true
          return (
            <li key={item}>
              <button
                type="button"
                className="flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-accent/40"
                onClick={() =>
                  setChecked((current) => ({ ...current, [index]: !current[index] }))
                }
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 size-4 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 size-4 text-muted-foreground" />
                )}
                <span className={cn(done && 'line-through text-muted-foreground')}>{item}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="text-xs text-muted-foreground">
        Exercício proposto: pratique no seu repositório <strong>estante</strong>.
      </p>
    </div>
  )
}
