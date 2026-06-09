'use client'

import { STARS_TO_WIN } from '../data/gameData'

interface Props {
  filled: number
  accent?: 'green' | 'gold'
  compact?: boolean
}

/** متتبّع تقدّم من 15 نجمة لكل فريق */
export default function ProgressStars({ filled, accent = 'gold', compact = false }: Props) {
  const color = accent === 'green' ? 'text-kw-green-light' : 'text-kw-gold'
  return (
    <div
      className={`flex flex-wrap gap-1 ${compact ? 'max-w-[180px]' : ''}`}
      dir="rtl"
      aria-label={`${filled} من ${STARS_TO_WIN} نجوم`}
    >
      {Array.from({ length: STARS_TO_WIN }).map((_, i) => {
        const isFilled = i < filled
        return (
          <span
            key={i}
            className={`transition-all duration-300 ${compact ? 'text-sm' : 'text-lg sm:text-xl'} ${
              isFilled ? `${color} animate-star-pop drop-shadow-[0_0_6px_rgba(201,162,39,0.7)]` : 'text-white/15'
            }`}
          >
            ★
          </span>
        )
      })}
    </div>
  )
}
