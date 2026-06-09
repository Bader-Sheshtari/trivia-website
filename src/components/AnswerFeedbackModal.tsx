'use client'

import type { Question } from '../types'

interface Props {
  question: Question
  selectedAnswer: string | null
  isCorrect: boolean
  timedOut: boolean
  pointsAwarded: number
  isLast: boolean
  onNext: () => void
}

/** نافذة نتيجة الإجابة مع الشرح والسياق التعليمي */
export default function AnswerFeedbackModal({
  question,
  selectedAnswer,
  isCorrect,
  timedOut,
  pointsAwarded,
  isLast,
  onNext,
}: Props) {
  const headline = timedOut ? 'انتهى الوقت!' : isCorrect ? 'إجابة صحيحة!' : 'إجابة خاطئة!'
  const headColor = isCorrect ? 'text-kw-green-light' : 'text-kw-red-light'
  const headIcon = timedOut ? '⏰' : isCorrect ? '✅' : '❌'

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" dir="rtl">
      <div className="w-full max-w-lg animate-scale-in panel border-2 p-5 sm:p-6">
        <div className="text-center">
          <div className={`text-5xl ${isCorrect ? 'animate-pulse-strong' : 'animate-shake'}`}>{headIcon}</div>
          <h2 className={`mt-2 text-2xl font-black sm:text-3xl ${headColor}`}>{headline}</h2>
          {pointsAwarded > 0 && (
            <p className="mt-1 text-lg font-bold text-kw-gold-light animate-fade-in">
              +{pointsAwarded} نقطة
            </p>
          )}
          {pointsAwarded < 0 && (
            <p className="mt-1 text-lg font-bold text-kw-red-light animate-fade-in">
              {pointsAwarded} نقطة (تحدي السرعة)
            </p>
          )}
        </div>

        {/* الإجابة الصحيحة */}
        <div className="mt-4 rounded-xl border border-kw-green-light/50 bg-kw-green/20 p-3 text-center">
          <span className="text-xs text-kw-cream/70">الإجابة الصحيحة</span>
          <p className="text-lg font-extrabold text-kw-green-light sm:text-xl">{question.correctAnswer}</p>
          {!isCorrect && selectedAnswer && !timedOut && (
            <p className="mt-1 text-sm text-kw-red-light">إجابتك: {selectedAnswer}</p>
          )}
        </div>

        {/* الشرح التعليمي */}
        <div className="mt-4 rounded-xl border border-kw-gold/30 bg-kw-wood-deep/60 p-4">
          <div className="mb-1 flex items-center gap-2 text-kw-gold-light">
            <span>📚</span>
            <span className="text-sm font-bold">معلومة وسياق</span>
          </div>
          <p className="text-sm leading-relaxed text-kw-cream sm:text-base">{question.explanation}</p>
          <p className="mt-2 text-xs text-kw-cream/60">التصنيف: {question.category}</p>
        </div>

        <button onClick={onNext} className="btn-primary mt-5 w-full text-xl">
          {isLast ? 'إنهاء الجولة 🏁' : 'السؤال التالي ←'}
        </button>
      </div>
    </div>
  )
}
