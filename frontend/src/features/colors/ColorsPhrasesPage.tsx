import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../shared/ui/PageHeader'
import { useLang } from '../../shared/lib/useLang'
import { shuffle } from '../../shared/lib/random'
import { COLORS, FORM_KEYS, type Color, type ColorForm } from './data'
import { NOUNS, NOUN_BY_ID, PHRASES, nounInPhrase, type Phrase } from './phrases'
import { ColorTile, Painted } from './ColorTile'

type Tab = 'exercise' | 'nouns'

const COLOR_BY_ID = Object.fromEntries(COLORS.map((c) => [c.id, c])) as Record<string, Color>

interface Option {
  id: string
  form: ColorForm
  correct: boolean
}

/** Four forms to choose from. An invariable colour offers its one real form plus invented "agreed" ones. */
function makeOptions(phrase: Phrase): Option[] {
  const color = COLOR_BY_ID[phrase.colorId]
  const answer = NOUN_BY_ID[phrase.nounId].form
  const options: Option[] = color.invariable
    ? [
        { id: 'base', form: color.forms.ms, correct: true },
        ...(color.decoys ?? []).map((form, i) => ({ id: `decoy${i}`, form, correct: false })),
      ]
    : FORM_KEYS.map((key) => ({ id: key, form: color.forms[key], correct: key === answer }))
  return shuffle(options)
}

export function ColorsPhrasesPage() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('exercise')

  return (
    <section>
      <PageHeader title={t('colors.phrases.title')} backTo="/colors" />
      <div role="tablist" className="mb-4 grid grid-cols-2 rounded-xl bg-slate-200 p-1 text-sm font-medium">
        {(['exercise', 'nouns'] as const).map((key) => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-lg px-3 py-2 transition-colors ${tab === key ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'}`}
          >
            {t(`colors.phrases.tab.${key}`)}
          </button>
        ))}
      </div>
      {tab === 'exercise' ? <Exercise /> : <NounList />}
    </section>
  )
}

function Exercise() {
  const { t } = useTranslation()
  const lang = useLang()
  const [deck, setDeck] = useState<Phrase[]>(() => shuffle(PHRASES))
  const [index, setIndex] = useState(0)
  const [options, setOptions] = useState<Option[]>(() => makeOptions(deck[0]))
  const [pickedId, setPickedId] = useState<string | null>(null)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const phrase = deck[index]
  const color = COLOR_BY_ID[phrase.colorId]
  const noun = NOUN_BY_ID[phrase.nounId]
  const shown = nounInPhrase(noun, phrase.definite)
  const answer = noun.form
  const correctForm = color.forms[answer]
  const answered = pickedId !== null
  const isCorrect = options.find((o) => o.id === pickedId)?.correct ?? false

  const pick = (option: Option) => {
    if (answered) return
    setPickedId(option.id)
    setScore((s) => ({ correct: s.correct + (option.correct ? 1 : 0), total: s.total + 1 }))
  }

  const next = () => {
    let nextDeck = deck
    let nextIndex = index + 1
    if (nextIndex >= deck.length) {
      nextDeck = shuffle(PHRASES)
      nextIndex = 0
      setDeck(nextDeck)
    }
    setIndex(nextIndex)
    setOptions(makeOptions(nextDeck[nextIndex]))
    setPickedId(null)
  }

  const ringFor = (option: Option) => {
    if (!answered) return 'ring-slate-200'
    if (option.correct) return 'ring-green-500'
    if (option.id === pickedId) return 'ring-red-500'
    return 'ring-slate-200 opacity-50'
  }

  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-slate-500">
        <span>
          {index + 1} / {deck.length}
        </span>
        <span>
          {t('colors.quiz.score')}: {score.correct}/{score.total}
        </span>
      </div>

      <ColorTile className="mb-4 p-5 text-center">
        <div className="mb-3 text-sm text-slate-500">{phrase.translation[lang]}</div>
        <div lang="he" dir="rtl" className="flex items-center justify-center gap-3 text-3xl font-bold text-slate-900">
          <span>{shown.he}</span>
          {answered ? (
            <Painted he css={color.css}>
              {correctForm.he}
            </Painted>
          ) : (
            <span
              aria-label={t('colors.phrases.blank')}
              className="inline-flex h-10 w-20 items-center justify-center rounded-lg border-2 border-dashed border-slate-300"
            >
              <span className="h-5 w-5 rounded-full ring-1 ring-slate-400" style={{ backgroundColor: color.css }} />
            </span>
          )}
        </div>
        <div className="mt-2 text-slate-500">
          {shown.translit[lang]} {answered ? correctForm.translit[lang] : '…'}
        </div>
      </ColorTile>

      <div className="mb-2 text-sm text-slate-500">{t('colors.phrases.prompt')}</div>
      <ul className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              disabled={answered}
              onClick={() => pick(option)}
              className={`flex h-20 w-full flex-col items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-2 transition active:scale-[0.97] ${ringFor(option)}`}
            >
              <Painted he css={color.css} className="text-2xl font-bold">
                {option.form.he}
              </Painted>
              <Painted thin css={color.css} className="text-sm font-semibold">
                {option.form.translit[lang]}
              </Painted>
            </button>
          </li>
        ))}
      </ul>

      {answered && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div className="text-sm">
            <div className={`text-base font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {t(isCorrect ? 'colors.quiz.correct' : 'colors.quiz.wrong')}
            </div>
            <div className="text-slate-600">
              <span lang="he" dir="rtl" className="font-semibold">
                {noun.he}
              </span>{' '}
              — {t(`colors.phrases.form.${answer}`)}
            </div>
            {noun.note && <div className="mt-1 text-amber-700">{noun.note[lang]}</div>}
            {color.invariable && (
              <div className="mt-1 text-amber-700">
                <span lang="he" dir="rtl" className="font-semibold">
                  {color.forms.ms.he}
                </span>{' '}
                — {t('colors.conjugation.invariable')}
              </div>
            )}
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
    </div>
  )
}

function NounList() {
  const { t } = useTranslation()
  const lang = useLang()

  return (
    <div className="flex flex-col gap-4">
      {FORM_KEYS.map((form) => (
        <ColorTile key={form} className="p-4">
          <h2 className="mb-2 font-semibold text-brand-700">{t(`colors.phrases.form.${form}`)}</h2>
          <ul className="divide-y divide-slate-100">
            {NOUNS.filter((n) => n.form === form).map((noun) => (
              <li key={noun.id} className="flex items-center justify-between gap-3 py-2">
                <span className="text-sm">
                  <span className="block">{noun.translation[lang]}</span>
                  <span className="block text-slate-500">{noun.translit[lang]}</span>
                  {noun.note && <span className="block text-xs text-amber-700">{noun.note[lang]}</span>}
                </span>
                <span lang="he" dir="rtl" className="text-xl font-semibold">
                  {noun.he}
                </span>
              </li>
            ))}
          </ul>
        </ColorTile>
      ))}
    </div>
  )
}
