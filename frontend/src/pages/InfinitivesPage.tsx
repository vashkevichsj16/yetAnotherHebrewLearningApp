import { useTranslation } from 'react-i18next'
import { PageHeader } from '../shared/ui/PageHeader'

export function InfinitivesPage() {
  const { t } = useTranslation()

  return (
    <section>
      <PageHeader title={t('infinitives.title')} />
      <p className="rounded-2xl bg-white p-6 text-center text-slate-500 ring-1 ring-slate-200">
        {t('infinitives.empty')}
      </p>
    </section>
  )
}
