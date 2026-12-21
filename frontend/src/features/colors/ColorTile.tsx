import type { ReactNode } from 'react'

export function ColorTile({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 ${className}`}>{children}</div>
}

/** Text painted in a colour with a black outline. */
export function Painted({
  css,
  className = '',
  children,
  he,
  thin,
}: {
  css: string
  className?: string
  children: ReactNode
  he?: boolean
  /** thinner outline for small text */
  thin?: boolean
}) {
  return (
    <span
      className={`${thin ? 'text-outline-thin' : 'text-outline'} ${className}`}
      style={{ color: css }}
      {...(he ? { lang: 'he', dir: 'rtl' } : {})}
    >
      {children}
    </span>
  )
}

/** Hebrew word with transliteration underneath, both painted in the colour. */
export function ColoredWord({ he, translit, css, size = 'lg' }: { he: string; translit: string; css: string; size?: 'lg' | 'md' }) {
  return (
    <div className="text-center">
      <Painted he css={css} className={`block font-bold ${size === 'lg' ? 'text-3xl' : 'text-2xl'}`}>
        {he}
      </Painted>
      <Painted thin css={css} className={`block font-semibold ${size === 'lg' ? 'text-base' : 'text-sm'}`}>
        {translit}
      </Painted>
    </div>
  )
}
