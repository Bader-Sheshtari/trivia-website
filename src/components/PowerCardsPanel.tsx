'use client'

import { POWER_CARDS } from '../data/gameData'
import type { PowerCardId, TeamState } from '../types'

interface Props {
  team: TeamState
  teamName: string
  disabled: boolean
  onUse: (id: PowerCardId) => void
}

/** لوحة بطاقات القوة — كل بطاقة تُستخدم مرة واحدة لكل فريق */
export default function PowerCardsPanel({ team, teamName, disabled, onUse }: Props) {
  return (
    <div className="panel p-3 sm:p-4" dir="rtl">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-sm font-extrabold text-kw-gold-light sm:text-base">
          بطاقات القوة — {teamName}
        </h4>
        <span className="text-[10px] text-kw-cream/60">مرة واحدة لكل بطاقة</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {POWER_CARDS.map((card) => {
          const used = team.usedCards.includes(card.id)
          const isDisabled = used || disabled
          return (
            <button
              key={card.id}
              onClick={() => onUse(card.id)}
              disabled={isDisabled}
              title={card.description}
              className={`group relative flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition-all duration-200 ${
                used
                  ? 'cursor-not-allowed border-white/10 bg-black/40 opacity-40 grayscale'
                  : isDisabled
                    ? 'cursor-not-allowed border-kw-gold/20 bg-kw-wood/40 opacity-60'
                    : 'border-kw-gold/40 bg-kw-wood-light/60 hover:border-kw-gold hover:bg-kw-gold/15 hover:scale-105 active:scale-95'
              }`}
            >
              <span className="text-lg sm:text-2xl">{card.icon}</span>
              <span className="text-[9px] font-bold leading-tight text-kw-cream sm:text-[11px]">
                {card.title}
              </span>
              {used && (
                <span className="absolute inset-0 flex items-center justify-center text-2xl text-kw-red">
                  ✕
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
