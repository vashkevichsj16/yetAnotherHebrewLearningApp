import { useTranslation } from 'react-i18next'
import { MenuCard } from '../../shared/ui/MenuCard'
import { PageHeader } from '../../shared/ui/PageHeader'

const ITEMS = [
  { to: '/colors/review', key: 'review' },
  { to: '/colors/conjugation', key: 'conjugation' },
  { to: '/colors/quiz', key: 'quiz' },
  { to: '/colors/phrases', key: 'phrases' },
] as const

export function ColorsMenuPage() {
  const { t } = useTranslation()

  return (
    <section>
      <PageHeader title={t('colors.title')} />
      <ul className="flex flex-col gap-3">
        {ITEMS.map(({ to, key }) => (
          <li key={key}>
            <MenuCard to={to} title={t(`colors.${key}.title`)} description={t(`colors.${key}.description`)} />
          </li>
        ))}
      </ul>
    </section>
  )
}
