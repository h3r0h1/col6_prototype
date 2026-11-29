import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function Card({ children, className = '', onClick }: Props) {
  const base = 'bg-card rounded-2xl p-4 shadow-sm'
  const interactive = onClick ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''
  return (
    <div className={`${base} ${interactive} ${className}`} onClick={onClick}>
      {children}
    </div>
  )
}
