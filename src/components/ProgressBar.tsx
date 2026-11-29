interface Props {
  value: number
  color?: string
  className?: string
}

export function ProgressBar({ value, color = 'bg-peach', className = '' }: Props) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className={`w-full bg-border rounded-full h-2.5 overflow-hidden ${className}`}>
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
