'use client'

import { LEVELS } from '../data/gameData'
import type { Level } from '../types'

interface Props {
  teamNames: [string, string]
  onSelect: (level: Level) => void
  onBack: () => void
}

/** شاشة اختيار مستوى الصعوبة */
export default function LevelSelector({ teamNames, onSelect, onBack }: Props) {
  return (
    <div className="bg-stage flex min-h-screen flex-col items-center justify-center p-6" dir="rtl">
      <div className="w-full max-w-4xl animate-slide-up">
        <h2 className="text-center text-3xl font-black gold-text sm:text-4xl">اختر مستوى الصعوبة</h2>
        <p className="mt-2 text-center text-sm text-kw-cream/80">
          المنافسة بين <b className="text-kw-green-light">{teamNames[0]}</b> و{' '}
          <b className="text-kw-gold-light">{teamNames[1]}</b>
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => onSelect(lvl.id)}
              className={`group flex flex-col items-center rounded-2xl border-2 border-kw-gold/30 bg-gradient-to-b ${lvl.color} p-6 text-center transition-all duration-200 hover:scale-105 hover:border-kw-gold hover:shadow-glow-gold active:scale-95`}
            >
              <span className="text-5xl transition-transform group-hover:scale-110">{lvl.icon}</span>
              <h3 className="mt-3 text-2xl font-black text-white drop-shadow">{lvl.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{lvl.description}</p>
              <span className="mt-4 rounded-full bg-black/30 px-4 py-1 text-xs font-bold text-kw-cream">
                ابدأ بهذا المستوى ←
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button onClick={onBack} className="btn-ghost">رجوع</button>
        </div>
      </div>
    </div>
  )
}
