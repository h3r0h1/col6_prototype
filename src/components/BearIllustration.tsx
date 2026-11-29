import type { PlanId } from '../data/mockBear'

export type BearMood = 'happy' | 'sad' | 'sleeping'

const SIZE_PX: Record<PlanId, number> = {
  S: 48,
  M: 96,
  L: 128,
  XL: 180,
}

interface Props {
  size?: PlanId
  mood?: BearMood
  px?: number
  className?: string
}

export function BearIllustration({ size = 'M', mood = 'happy', px, className = '' }: Props) {
  const dim = px ?? SIZE_PX[size]

  const eyes =
    mood === 'sleeping' ? (
      <>
        <path
          d="M 42 57 Q 47 52 52 57"
          stroke="#2E1A0E"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 68 57 Q 73 52 78 57"
          stroke="#2E1A0E"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ) : (
      <>
        <circle cx="47" cy="57" r="5.5" fill="#2E1A0E" />
        <circle cx="73" cy="57" r="5.5" fill="#2E1A0E" />
        <circle cx="49" cy="55" r="2" fill="white" />
        <circle cx="75" cy="55" r="2" fill="white" />
      </>
    )

  const mouth =
    mood === 'sad' ? (
      <path
        d="M 52 80 Q 60 74 68 80"
        stroke="#2E1A0E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M 52 78 Q 60 86 68 78"
        stroke="#2E1A0E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    )

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left ear */}
      <circle cx="22" cy="27" r="18" fill="#A67B5B" />
      <circle cx="22" cy="27" r="10" fill="#C9977A" />
      {/* Right ear */}
      <circle cx="98" cy="27" r="18" fill="#A67B5B" />
      <circle cx="98" cy="27" r="10" fill="#C9977A" />
      {/* Head */}
      <circle cx="60" cy="65" r="42" fill="#A67B5B" />
      {/* Snout */}
      <ellipse cx="60" cy="78" rx="22" ry="15" fill="#D4B5A0" />
      {/* Eyes */}
      {eyes}
      {/* Nose */}
      <ellipse cx="60" cy="70" rx="4" ry="3" fill="#2E1A0E" />
      {/* Mouth */}
      {mouth}
      {/* Sleeping Zs */}
      {mood === 'sleeping' && (
        <>
          <text x="82" y="40" fontSize="11" fill="#8B6558" fontWeight="bold" fontFamily="system-ui">
            z
          </text>
          <text x="91" y="29" fontSize="15" fill="#8B6558" fontWeight="bold" fontFamily="system-ui">
            z
          </text>
        </>
      )}
    </svg>
  )
}
