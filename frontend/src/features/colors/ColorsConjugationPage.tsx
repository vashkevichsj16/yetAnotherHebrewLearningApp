import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../shared/ui/PageHeader'
import { useLang } from '../../shared/lib/useLang'
import { COLORS, type FormKey } from './data'
import { ColoredWord, ColorTile } from './ColorTile'

const ROWS: { number: 'singular' | 'plural'; forms: [FormKey, FormKey] }[] = [
  { number: 'singular', forms: ['ms', 'fs'] },
  { number: 'plural', forms: ['mp', 'fp'] },
]

export function ColorsConjugationPage() {
  const { t } = useTranslation()
  const lang = useLang()

  return (
    <section>
      <PageHeader title={t('colors.conjugation.title')} backTo="/colors" />
      <ul className="flex flex-col gap-3">
        {COLORS.map((color) => {
          const muted = 'text-slate-500'
          return (
            <li key={color.id}>
              <ColorTile>
                <div className={`mb-2 text-sm font-medium ${muted}`}>{color.translation[lang]}</div>
                {color.invariable && (
                  <div className="mb-2 text-xs text-amber-700">{t('colors.conjugation.invariable')}</div>
                )}
                <div className={`grid grid-cols-[auto_1fr_1fr] items-center gap-x-2 gap-y-3 text-xs ${muted}`}>
                  <span />
                  <span className="text-center">{t('colors.conjugation.masculine')}</span>
                  <span className="text-center">{t('colors.conjugation.feminine')}</span>
                  {ROWS.map(({ number, forms }) => (
                    <Row key={number} label={t(`colors.conjugation.${number}`)}>
                      {forms.map((key) => (
                        <ColoredWord
                          key={key}
                          he={color.forms[key].he}
                          translit={color.forms[key].translit[lang]}
                          css={color.css}
                          size="md"
                        />
                      ))}
                    </Row>
                  ))}
                </div>
              </ColorTile>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <>
      <span className="pe-1">{label}</span>
      {children}
    </>
  )
}
