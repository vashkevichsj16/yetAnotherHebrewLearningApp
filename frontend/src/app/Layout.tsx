import { Link, Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../shared/ui/LanguageSwitcher'

export function Layout() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <header className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-brand-700">
          {t('app.title')}
        </Link>
        <LanguageSwitcher />
      </header>
      <main className="flex-1 px-4 pb-6">
        <Outlet />
      </main>
    </div>
  )
}
