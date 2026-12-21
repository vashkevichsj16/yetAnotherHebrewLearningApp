import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../shared/ui/PageHeader'
import { useLang } from '../../shared/lib/useLang'
import { COLORS } from './data'
import { ColoredWord, ColorTile } from './ColorTile'

export function ColorsReviewPage() {
  const { t } = useTranslation()
  const lang = useLang()

  return (
    <section>
      <PageHeader title={t('colors.review.title')} backTo="/colors" />
      <ul className="grid grid-cols-2 gap-3">
        {COLORS.map((color) => (
          <li key={color.id}>
            <ColorTile className="py-4">
              <ColoredWord he={color.forms.ms.he} translit={color.forms.ms.translit[lang]} css={color.css} />
            </ColorTile>
          </li>
        ))}
      </ul>
    </section>
  )
}
