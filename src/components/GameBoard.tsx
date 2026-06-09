'use client'

import type { PowerCardId, Question, TeamState, TeamIndex, Level } from '../types'
import { LEVEL_LABEL, STARS_TO_WIN } from '../data/gameData'
import ScoreBoard from './ScoreBoard'
import Timer from './Timer'
import HostCharacter from './HostCharacter'
import PowerCardsPanel from './PowerCardsPanel'
import QuestionCard from './QuestionCard'

interface Props {
  teams: [TeamState, TeamState]
  currentTeam: TeamIndex
  level: Level
  questionNumber: number
  question: Question
  options: string[]
  timeLeft: number
  timerTotal: number
  timerRunning: boolean
  selectedAnswer: string | null
  answered: boolean
  hostMessage: string
  hostMood: 'neutral' | 'happy' | 'sad' | 'excited'
  doubleActive: boolean
  onAnswer: (option: string) => void
  onTimeExpire: () => void
  onUsePowerCard: (id: PowerCardId) => void
  onQuit: () => void
}

/** الشاشة الرئيسية للعبة */
export default function GameBoard({
  teams,
  currentTeam,
  level,
  questionNumber,
  question,
  options,
  timeLeft,
  timerTotal,
  timerRunning,
  selectedAnswer,
  answered,
  hostMessage,
  hostMood,
  doubleActive,
  onAnswer,
  onTimeExpire,
  onUsePowerCard,
  onQuit,
}: Props) {
  const cur = teams[currentTeam]

  return (
    <div className="bg-parliament min-h-screen p-3 sm:p-5" dir="rtl">
      {/* شريط العلم العلوي */}
      <div className="fixed inset-x-0 top-0 z-20 flex h-1.5">
        <div className="flex-1 bg-kw-green" />
        <div className="flex-1 bg-kw-cream" />
        <div className="flex-1 bg-kw-red" />
      </div>

      <div className="mx-auto max-w-5xl space-y-4 pt-3">
        {/* الرأس: لوحة النتائج */}
        <ScoreBoard teams={teams} currentTeam={currentTeam} />

        {/* شريط المعلومات */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-kw-gold/30 bg-kw-wood-deep/60 px-3 py-2 text-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-bold text-kw-gold-light">المستوى: {LEVEL_LABEL[level]}</span>
            <span className="text-kw-cream/80">السؤال رقم {questionNumber}</span>
            <span className="text-kw-cream/80">الهدف: {STARS_TO_WIN} إجابة صحيحة</span>
            {doubleActive && (
              <span className="animate-pulse-strong rounded-full bg-kw-gold px-2 py-0.5 text-xs font-bold text-kw-wood-deep">
                ✖️2 نقاط مضاعفة!
              </span>
            )}
          </div>
          <button onClick={onQuit} className="rounded-lg border border-kw-red/40 px-3 py-1 text-xs font-bold text-kw-red-light hover:bg-kw-red/15">
            إنهاء اللعبة
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto]">
          {/* العمود الرئيسي */}
          <div className="space-y-4">
            <HostCharacter message={hostMessage} mood={hostMood} />
            <QuestionCard
              question={question}
              options={options}
              selectedAnswer={selectedAnswer}
              answered={answered}
              onAnswer={onAnswer}
            />
          </div>

          {/* العمود الجانبي: المؤقت */}
          <div className="order-first flex items-center justify-center lg:order-none lg:flex-col lg:justify-start lg:pt-4">
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-kw-gold/30 bg-kw-wood-deep/60 p-4">
              <span className="text-xs font-bold text-kw-cream/70">الوقت المتبقّي</span>
              <Timer
                seconds={timeLeft}
                total={timerTotal}
                running={timerRunning}
                onExpire={onTimeExpire}
              />
              <div className="text-center text-xs text-kw-cream/70">
                دور فريق
                <div className="font-black text-kw-gold-light">{cur.name}</div>
              </div>
            </div>
          </div>
        </div>

        {/* بطاقات القوة */}
        <PowerCardsPanel
          team={cur}
          teamName={cur.name}
          disabled={answered}
          onUse={onUsePowerCard}
        />
      </div>
    </div>
  )
}
