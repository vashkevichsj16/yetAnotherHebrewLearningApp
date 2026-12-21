import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../shared/ui/PageHeader'
import { useLang } from '../../shared/lib/useLang'
import { shuffle } from '../../shared/lib/random'
import { COLORS, type Color } from './data'

type Mode = 'word' | 'swatch'

const OPTIONS_COUNT = 6

interface Question {
  answer: Color
  options: Color[]
}

function makeQuestion(previousId?: string): Question {
  const answer = shuffle(COLORS.filter((c) => c.id !== previousId))[0]
  const distractors = shuffle(COLORS.filter((c) => c.id !== answer.id)).slice(0, OPTIONS_COUNT - 1)
  return { answer, options: shuffle([answer, ...distractors]) }
}

export function ColorsQuizPage() {
  const { t } = useTranslation()
  const lang = useLang()
  const [mode, setMode] = useState<Mode>('word')
  const [question, setQuestion] = useState(() => makeQuestion())
  const [pickedId, setPickedId] = useState<string | null>(null)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const answered = pickedId !== null
  const isCorrect = pickedId === question.answer.id
  const { answer } = question

  const pick = (id: string) => {
    if (answered) return
    setPickedId(id)
    setScore((s) => ({ correct: s.correct + (id === answer.id ? 1 : 0), total: s.total + 1 }))
  }

  const next = () => {
    setQuestion(makeQuestion(answer.id))
    setPickedId(null)
  }

  const switchMode = (m: Mode) => {
    if (m === mode) return
    setMode(m)
    setScore({ correct: 0, total: 0 })
    next()
  }

  const optionState = (id: string) => {
    if (!answered) return 'idle'
    if (id === answer.id) return 'correct'
    if (id === pickedId) return 'wrong'
    return 'dimmed'
  }

  return (
    <section>
      <PageHeader title={t('colors.quiz.title')} backTo="/colors" />

      <div role="tablist" className="mb-4 grid grid-cols-2 rounded-xl bg-slate-200 p-1 text-sm font-medium">
        {(['word', 'swatch'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => switchMode(m)}
            className={`rounded-lg px-3 py-2 transition-colors ${mode === m ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'}`}
          >
            {t(`colors.quiz.mode.${m}`)}
          </button>
        ))}
      </div>

      <div className="mb-2 flex justify-between text-sm text-slate-500">
        <span>{t(`colors.quiz.prompt.${mode}`)}</span>
        <span>
          {t('colors.quiz.score')}: {score.correct}/{score.total}
        </span>
      </div>

      <div className="mb-4 flex min-h-36 items-center justify-center rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        {mode === 'word' ? (
          <span lang="he" dir="rtl" className="text-5xl font-bold text-slate-900">
            {answer.forms.ms.he}
          </span>
        ) : (
          <Swatch css={answer.css} className="h-28 w-28" />
        )}
      </div>

      <ul className="grid grid-cols-3 gap-3">
        {question.options.map((option) => {
          const state = optionState(option.id)
          return (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => pick(option.id)}
                disabled={answered}
                aria-label={mode === 'word' ? option.translation[lang] : undefined}
                className={`flex h-20 w-full items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-2 transition active:scale-[0.97] ${
                  {
                    idle: 'ring-slate-200',
                    correct: 'ring-green-500',
                    wrong: 'ring-red-500',
                    // fading a swatch would change its colour, so only words fade
                    dimmed: mode === 'swatch' ? 'opacity-50 ring-slate-200' : 'ring-slate-200',
                  }[state]
                }`}
              >
                {mode === 'word' ? (
                  <Swatch css={option.css} className="h-full w-full" />
                ) : (
                  <span lang="he" dir="rtl" className="text-2xl font-bold text-slate-900">
                    {option.forms.ms.he}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      {answered && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div>
            <div className={`font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {t(isCorrect ? 'colors.quiz.correct' : 'colors.quiz.wrong')}
            </div>
            <div className="text-sm text-slate-600">
              <span lang="he" dir="rtl" className="font-semibold">
                {answer.forms.ms.he}
              </span>{' '}
              · {answer.forms.ms.translit[lang]} · {answer.translation[lang]}
            </div>
          </div>
          <button
            type="button"
            onClick={next}
            autoFocus
            className="shrink-0 rounded-xl bg-brand-600 px-4 py-2 font-medium text-white active:scale-[0.97]"
          >
            {t('colors.quiz.next')}
          </button>
        </div>
      )}
    </section>
  )
}

function Swatch({ css, className = '' }: { css: string; className?: string }) {
  return <span className={`block rounded-xl ring-1 ring-slate-300 ${className}`} style={{ backgroundColor: css }} />
}
