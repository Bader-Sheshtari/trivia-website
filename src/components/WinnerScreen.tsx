'use client'

import { useEffect, useRef } from 'react'
import type { TeamState } from '../types'
import Confetti from './Confetti'
import { playSound } from '../utils/sound'

interface Props {
  winner: TeamState
  loser: TeamState
  onPlayAgain: () => void
  onHallOfFame: () => void
  savedToHall: boolean
  onSave: () => void
}

/** شاشة الفائز مع كأس وقصاصات احتفالية */
export default function WinnerScreen({
  winner,
  loser,
  onPlayAgain,
  onHallOfFame,
  savedToHall,
  onSave,
}: Props) {
  const played = useRef(false)
  useEffect(() => {
    if (!played.current) {
      playSound('victory')
      played.current = true
    }
  }, [])

  return (
    <div className="bg-parliament relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6 text-center" dir="rtl">
      <Confetti count={110} />

      <div className="relative z-20 animate-slide-up">
        <div className="text-8xl animate-trophy-bounce drop-shadow-[0_0_25px_rgba(201,162,39,0.8)]">🏆</div>
        <p className="mt-2 text-lg font-bold text-kw-cream/80">الفريق الفائز</p>
        <h1 className="mt-1 text-5xl font-black gold-text drop-shadow sm:text-6xl">{winner.name}</h1>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4">
          <div className="panel p-4">
            <div className="text-3xl font-black text-kw-gold-light digital">{winner.score}</div>
            <div className="text-xs text-kw-cream/70">النقاط النهائية</div>
          </div>
          <div className="panel p-4">
            <div className="text-3xl font-black text-kw-green-light digital">{winner.correct}</div>
            <div className="text-xs text-kw-cream/70">إجابات صحيحة</div>
          </div>
        </div>

        <p className="mt-5 text-sm text-kw-cream/75">
          الفريق المنافس <b className="text-kw-cream">{loser.name}</b> — {loser.score} نقطة ({loser.correct} صحيحة)
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={onPlayAgain} className="btn-primary text-xl">العب مرة أخرى 🔁</button>
          {!savedToHall ? (
            <button onClick={onSave} className="btn-ghost text-lg">💾 احفظ في قاعة المشاهير</button>
          ) : (
            <button onClick={onHallOfFame} className="btn-ghost text-lg">🏆 عرض قاعة المشاهير</button>
          )}
        </div>
        {savedToHall && (
          <p className="mt-3 animate-fade-in text-sm font-bold text-kw-green-light">
            ✅ تم حفظ النتيجة في قاعة المشاهير
          </p>
        )}
      </div>
    </div>
  )
}
