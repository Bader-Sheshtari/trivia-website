'use client'

import { playSound } from '../utils/sound'

interface Props {
  team1Name: string
  team2Name: string
  onBuzz: (team: 0 | 1) => void
}

/**
 * شاشة تحدي السرعة — أول فريق يضغط الجرس يحصل على فرصة الإجابة.
 * إجابة صحيحة +100، خاطئة -50.
 */
export default function SpeedChallenge({ team1Name, team2Name, onBuzz }: Props) {
  const buzz = (team: 0 | 1) => {
    playSound('buzzer')
    onBuzz(team)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-gradient-to-b from-kw-red/40 to-black/85 p-4 backdrop-blur-sm" dir="rtl">
      <div className="w-full max-w-2xl animate-scale-in text-center">
        <div className="mb-2 text-6xl animate-pulse-strong">⚡</div>
        <h2 className="text-3xl font-black text-kw-gold-light sm:text-4xl">تحدّي السرعة!</h2>
        <p className="mt-2 text-kw-cream/90">
          أول فريق يضغط على الجرس يحصل على فرصة الإجابة.
          <br />
          <span className="text-kw-green-light">صحيح +100</span> ·{' '}
          <span className="text-kw-red-light">خطأ -50</span>
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            onClick={() => buzz(0)}
            className="group flex flex-col items-center gap-3 rounded-3xl border-4 border-kw-green-light bg-gradient-to-b from-kw-green to-kw-green-deep p-8 shadow-glow-green transition-all hover:scale-105 active:scale-95"
          >
            <span className="text-6xl transition-transform group-hover:scale-110 group-active:scale-90">🔔</span>
            <span className="text-2xl font-black text-kw-cream">{team1Name}</span>
            <span className="text-sm text-kw-cream/70">اضغط الجرس!</span>
          </button>
          <button
            onClick={() => buzz(1)}
            className="group flex flex-col items-center gap-3 rounded-3xl border-4 border-kw-gold bg-gradient-to-b from-kw-gold to-kw-wood p-8 shadow-glow-gold transition-all hover:scale-105 active:scale-95"
          >
            <span className="text-6xl transition-transform group-hover:scale-110 group-active:scale-90">🔔</span>
            <span className="text-2xl font-black text-kw-cream">{team2Name}</span>
            <span className="text-sm text-kw-cream/70">اضغط الجرس!</span>
          </button>
        </div>
      </div>
    </div>
  )
}
