'use client'

import { useEffect, useRef } from 'react'
import { playSound } from '../utils/sound'

interface Props {
  seconds: number
  total: number
  running: boolean
  onExpire: () => void
}

/**
 * مؤقت تنازلي بارز.
 * أخضر (الكل>=10) — برتقالي (9-5) — أحمر (4-0) مع نبض في آخر 5 ثوانٍ.
 * المنطق الفعلي للعد يدار في App؛ هذا المكوّن للعرض + صوت التكتكة.
 */
export default function Timer({ seconds, total, running, onExpire }: Props) {
  const lastTick = useRef<number>(-1)

  useEffect(() => {
    if (!running) return
    if (seconds <= 0) {
      onExpire()
      return
    }
    if (seconds <= 5 && seconds !== lastTick.current) {
      playSound('tick')
      lastTick.current = seconds
    }
  }, [seconds, running, onExpire])

  const pct = Math.max(0, Math.min(100, (seconds / total) * 100))
  const danger = seconds <= 4
  const warn = seconds <= 9 && seconds > 4
  const color = danger ? '#c41e3a' : warn ? '#e0892a' : '#0e6b3f'
  const ring = danger ? 'shadow-glow-red' : warn ? '' : 'shadow-glow-green'

  return (
    <div className="flex flex-col items-center gap-2" dir="rtl">
      <div
        className={`relative flex h-20 w-20 items-center justify-center rounded-full sm:h-24 sm:w-24 ${ring} ${
          danger && running ? 'animate-pulse-strong' : ''
        }`}
        style={{
          background: `conic-gradient(${color} ${pct}%, rgba(255,255,255,0.08) ${pct}%)`,
        }}
      >
        <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full bg-kw-wood-deep">
          <span
            className="digital text-3xl font-black sm:text-4xl"
            style={{ color }}
          >
            {Math.max(0, seconds)}
          </span>
        </div>
      </div>
      <span className="text-xs font-bold text-kw-cream/70">ثانية</span>
    </div>
  )
}
