import { useTranslation } from 'react-i18next'
import { MenuCard } from '../shared/ui/MenuCard'

const MENU_ITEMS = [
  { to: '/infinitives', key: 'infinitives', hebrew: 'שם הפועל' },
  { to: '/colors', key: 'colors', hebrew: 'צבעים' },
] as const

export function HomePage() {
  const { t } = useTranslation()

  return (
    <section>
      <p className="mb-4 text-slate-500">{t('app.subtitle')}</p>
      <nav>
        <ul className="flex flex-col gap-3">
          {MENU_ITEMS.map(({ to, key, hebrew }) => (
            <li key={key}>
              <MenuCard
                to={to}
                title={t(`menu.${key}.title`)}
                description={t(`menu.${key}.description`)}
                hebrew={hebrew}
              />
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
