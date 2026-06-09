'use client'

import { useState } from 'react'
import { WHEEL_OUTCOMES } from '../data/gameData'
import type { WheelOutcome } from '../types'
import { playSound } from '../utils/sound'

interface Props {
  teamName: string
  onResult: (outcome: WheelOutcome) => void
}

const N = WHEEL_OUTCOMES.length
const SEG = 360 / N

/** عجلة المكافآت الدوّارة — تظهر كل 5 أسئلة */
export default function BonusWheel({ teamName, onResult }: Props) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<WheelOutcome | null>(null)

  const spin = () => {
    if (spinning || result) return
    setSpinning(true)
    playSound('wheel')
    const index = Math.floor(Math.random() * N)
    const turns = 5 + Math.floor(Math.random() * 3)
    // المؤشر في الأعلى؛ نحاذي منتصف القطاع المختار للأعلى
    const target = turns * 360 + (360 - (index * SEG + SEG / 2))
    setRotation(target)
    window.setTimeout(() => {
      setSpinning(false)
      setResult(WHEEL_OUTCOMES[index])
      playSound(WHEEL_OUTCOMES[index].id === 'loseTurn' ? 'wrong' : 'correct')
    }, 4200)
  }

  const gradient = WHEEL_OUTCOMES.map(
    (o, i) => `${o.color} ${i * SEG}deg ${(i + 1) * SEG}deg`,
  ).join(', ')

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" dir="rtl">
      <div className="w-full max-w-md animate-scale-in panel border-2 p-5 text-center sm:p-6">
        <h2 className="text-2xl font-black gold-text sm:text-3xl">🎡 عجلة المكافآت</h2>
        <p className="mt-1 text-sm text-kw-cream/80">دور المكافأة لفريق: <b className="text-kw-gold-light">{teamName}</b></p>

        <div className="relative mx-auto mt-5 h-64 w-64 sm:h-72 sm:w-72">
          {/* المؤشر */}
          <div className="absolute -top-1 left-1/2 z-10 -translate-x-1/2">
            <div className="h-0 w-0 border-x-[14px] border-t-[24px] border-x-transparent border-t-kw-gold drop-shadow-lg" />
          </div>
          {/* العجلة */}
          <div
            className="relative h-full w-full rounded-full border-4 border-kw-gold shadow-glow-gold"
            style={{
              background: `conic-gradient(${gradient})`,
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 4s cubic-bezier(0.17,0.67,0.18,1)' : 'none',
            }}
          >
            {WHEEL_OUTCOMES.map((o, i) => {
              const angle = i * SEG + SEG / 2
              return (
                <div
                  key={o.id}
                  className="absolute left-1/2 top-1/2 origin-left"
                  style={{ transform: `rotate(${angle}deg) translate(0,-50%)` }}
                >
                  <span className="block w-24 translate-x-3 text-[11px] font-bold text-white drop-shadow sm:text-xs">
                    {o.icon} {o.label}
                  </span>
                </div>
              )
            })}
          </div>
          {/* المركز */}
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-kw-gold bg-kw-wood-deep text-xl">
            🇰🇼
          </div>
        </div>

        {!result ? (
          <button onClick={spin} disabled={spinning} className="btn-primary mt-6 w-full text-xl">
            {spinning ? 'جارٍ الدوران...' : 'أدِر العجلة!'}
          </button>
        ) : (
          <div className="mt-5 animate-fade-in">
            <div className="rounded-xl border border-kw-gold/50 bg-kw-wood-deep/70 p-4">
              <div className="text-3xl">{result.icon}</div>
              <p className="text-xl font-black text-kw-gold-light">{result.label}</p>
              <p className="mt-1 text-sm text-kw-cream/85">{result.description}</p>
            </div>
            <button onClick={() => onResult(result)} className="btn-primary mt-4 w-full text-lg">
              متابعة ←
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
