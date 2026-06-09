'use client'

import { useEffect, useRef, useState } from 'react'
import type { TeamState } from '../types'
import ProgressStars from './ProgressStars'

interface TeamPanelProps {
  team: TeamState
  accent: 'green' | 'gold'
  active: boolean
}

/** عداد نقاط رقمي مع أنيميشن تصاعدي */
function AnimatedScore({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)

  useEffect(() => {
    const from = prev.current
    const to = value
    if (from === to) return
    const duration = 600
    const start = performance.now()
    let raf = 0
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(from + (to - from) * eased))
      if (t < 1) raf = requestAnimationFrame(step)
      else prev.current = to
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])

  return <span className="digital tabular-nums">{display}</span>
}

function TeamPanel({ team, accent, active }: TeamPanelProps) {
  const ring =
    accent === 'green'
      ? 'from-kw-green to-kw-green-deep border-kw-green-light/50'
      : 'from-kw-gold to-kw-wood border-kw-gold/50'
  const glow = accent === 'green' ? 'shadow-glow-green' : 'shadow-glow-gold'

  return (
    <div
      className={`relative flex-1 rounded-2xl border bg-gradient-to-b ${ring} p-3 sm:p-4 transition-all duration-300 ${
        active ? `${glow} scale-[1.02] ring-2 ring-kw-gold/60` : 'opacity-90'
      }`}
    >
      {active && (
        <span className="absolute -top-2 right-3 rounded-full bg-kw-gold px-3 py-0.5 text-xs font-bold text-kw-wood-deep shadow animate-pulse-strong">
          الدور الآن
        </span>
      )}
      <div className="flex items-center justify-between gap-2">
        <h3 className="truncate text-base font-extrabold text-kw-cream sm:text-xl">{team.name}</h3>
        <div className="rounded-lg bg-black/30 px-3 py-1 text-lg font-black text-kw-gold-light sm:text-2xl">
          <AnimatedScore value={team.score} />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-kw-cream/80 sm:text-sm">
        <span>إجابات صحيحة: <b className="text-kw-gold-light">{team.correct}</b></span>
      </div>
      <div className="mt-2">
        <ProgressStars filled={team.correct} accent={accent} compact />
      </div>
    </div>
  )
}

interface Props {
  teams: [TeamState, TeamState]
  currentTeam: 0 | 1
}

export default function ScoreBoard({ teams, currentTeam }: Props) {
  return (
    <div className="flex gap-3 sm:gap-4" dir="rtl">
      <TeamPanel team={teams[0]} accent="green" active={currentTeam === 0} />
      <div className="flex items-center justify-center px-1">
        <span className="rounded-full border border-kw-teal-light/50 bg-kw-teal-deep px-2 py-3 text-xs font-bold text-kw-cream shadow-[0_0_15px_rgba(58,110,120,0.5)] sm:text-sm">
          VS
        </span>
      </div>
      <TeamPanel team={teams[1]} accent="gold" active={currentTeam === 1} />
    </div>
  )
}
