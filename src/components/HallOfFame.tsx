'use client'

import { useEffect, useState } from 'react'
import type { HallOfFameEntry } from '../types'
import { loadHallOfFame, clearHallOfFame } from '../utils/hallOfFame'
import { formatDate } from '../utils/helpers'
import { LEVEL_LABEL } from '../data/gameData'

interface Props {
  onBack: () => void
}

const MEDALS = ['🥇', '🥈', '🥉']

/** قاعة المشاهير — أفضل 10 نتائج محفوظة في LocalStorage */
export default function HallOfFame({ onBack }: Props) {
  const [entries, setEntries] = useState<HallOfFameEntry[]>([])

  useEffect(() => {
    setEntries(loadHallOfFame())
  }, [])

  const handleClear = () => {
    clearHallOfFame()
    setEntries([])
  }

  return (
    <div className="bg-parliament min-h-screen p-6" dir="rtl">
      <div className="mx-auto max-w-3xl animate-fade-in">
        <div className="mb-6 text-center">
          <h2 className="text-4xl font-black gold-text">🏆 قاعة المشاهير</h2>
          <p className="mt-2 text-sm text-kw-cream/80">أفضل عشر نتائج في تاريخ المسابقة</p>
        </div>

        {entries.length === 0 ? (
          <div className="panel p-10 text-center">
            <div className="text-5xl">📜</div>
            <p className="mt-3 text-lg font-bold text-kw-cream">لا توجد نتائج محفوظة بعد</p>
            <p className="mt-1 text-sm text-kw-cream/70">العبوا أول جولة لتسجيل اسمكم هنا!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((e, i) => (
              <div
                key={e.id}
                className={`flex items-center gap-3 rounded-2xl border p-3 sm:p-4 ${
                  i === 0
                    ? 'border-kw-gold bg-kw-gold/15 shadow-glow-gold'
                    : 'border-kw-gold/25 bg-kw-wood/50'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kw-wood-deep text-2xl font-black text-kw-gold-light">
                  {MEDALS[i] ?? i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="text-lg font-extrabold text-kw-gold-light">{e.winnerName}</span>
                    <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px] text-kw-cream/70">
                      {LEVEL_LABEL[e.level]}
                    </span>
                  </div>
                  <p className="truncate text-xs text-kw-cream/70">
                    {e.team1Name} ضد {e.team2Name} · {formatDate(e.date)}
                  </p>
                </div>
                <div className="shrink-0 text-left">
                  <div className="digital text-xl font-black text-kw-cream">{e.winnerScore}</div>
                  <div className="text-[11px] text-kw-cream/70">{e.winnerCorrect} إجابة ✅</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse items-center justify-center gap-3 sm:flex-row">
          <button onClick={onBack} className="btn-primary text-lg">العودة للرئيسية</button>
          {entries.length > 0 && (
            <button onClick={handleClear} className="btn-ghost text-sm">مسح السجل</button>
          )}
        </div>
      </div>
    </div>
  )
}
