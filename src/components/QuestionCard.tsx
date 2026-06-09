'use client'

import type { Question } from '../types'

interface Props {
  question: Question
  options: string[]
  selectedAnswer: string | null
  answered: boolean
  onAnswer: (option: string) => void
}

const LETTERS = ['أ', 'ب', 'ج', 'د']

/** بطاقة السؤال مع منطقة الصورة وأربعة خيارات */
export default function QuestionCard({
  question,
  options,
  selectedAnswer,
  answered,
  onAnswer,
}: Props) {
  return (
    <div className="panel p-4 sm:p-5" dir="rtl">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-kw-gold/20 px-3 py-1 text-xs font-bold text-kw-gold-light">
          {question.category}
        </span>
        <span className="text-xs text-kw-cream/60">
          {question.type === 'image' ? '🖼️ سؤال مصوّر' : '📝 سؤال نصّي'}
        </span>
      </div>

      {/* منطقة الصورة التاريخية */}
      {question.type === 'image' && (
        <div className="mb-4 overflow-hidden rounded-xl border border-kw-gold/30">
          <ImageArea src={question.image} />
        </div>
      )}

      <h2 className="mb-4 text-center text-xl font-extrabold leading-relaxed text-kw-cream sm:text-2xl">
        {question.question}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt, i) => {
          const isCorrect = opt === question.correctAnswer
          const isSelected = opt === selectedAnswer
          let style =
            'border-kw-gold/30 bg-kw-wood-light/50 hover:border-kw-gold hover:bg-kw-gold/15 hover:scale-[1.02]'
          if (answered) {
            if (isCorrect) style = 'border-kw-green-light bg-kw-green/30 animate-correct-glow'
            else if (isSelected) style = 'border-kw-red bg-kw-red/25 animate-shake'
            else style = 'border-white/10 bg-kw-wood/40 opacity-50'
          }
          return (
            <button
              key={opt}
              onClick={() => !answered && onAnswer(opt)}
              disabled={answered}
              className={`flex items-center gap-3 rounded-xl border-2 p-3 text-right transition-all duration-200 active:scale-95 disabled:cursor-default sm:p-4 ${style}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kw-wood-deep text-base font-black text-kw-gold-light">
                {LETTERS[i]}
              </span>
              <span className="text-base font-bold text-kw-cream sm:text-lg">{opt}</span>
              {answered && isCorrect && <span className="mr-auto text-xl">✅</span>}
              {answered && isSelected && !isCorrect && <span className="mr-auto text-xl">❌</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** منطقة الصورة مع بديل نائب إذا لم تتوفر الصورة المحلية */
function ImageArea({ src }: { src?: string }) {
  return (
    <div className="relative aspect-[16/7] w-full bg-gradient-to-br from-kw-wood to-kw-green-deep">
      {/* بديل نائب خلف الصورة */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center">
        <span className="text-4xl">🏛️</span>
        <span className="mt-1 text-xs text-kw-cream/60">{src ?? 'صورة تاريخية'}</span>
        <span className="mt-0.5 text-[10px] text-kw-cream/40">ضع الصورة في مجلد public/images</span>
      </div>
      {src && (
        <img
          src={src}
          alt="صورة تاريخية"
          className="absolute inset-0 z-10 h-full w-full object-cover"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
      )}
    </div>
  )
}
