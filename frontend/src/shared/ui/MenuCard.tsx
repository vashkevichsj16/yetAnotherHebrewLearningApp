import { Link } from 'react-router'

interface MenuCardProps {
  to: string
  title: string
  description: string
  hebrew?: string
}

export function MenuCard({ to, title, description, hebrew }: MenuCardProps) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition active:scale-[0.98]"
    >
      <span>
        <span className="block text-lg font-semibold">{title}</span>
        <span className="block text-sm text-slate-500">{description}</span>
      </span>
      {hebrew && (
        <span lang="he" dir="rtl" className="shrink-0 text-xl font-medium text-brand-600">
          {hebrew}
        </span>
      )}
    </Link>
  )
}
