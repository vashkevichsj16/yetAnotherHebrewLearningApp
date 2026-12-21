import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export function PageHeader({ title, backTo = '/' }: { title: string; backTo?: string }) {
  const { t } = useTranslation()
  return (
    <>
      <Link to={backTo} className="mb-4 inline-block text-brand-600">
        ← {t('common.back')}
      </Link>
      <h1 className="mb-5 text-2xl font-bold">{title}</h1>
    </>
  )
}
