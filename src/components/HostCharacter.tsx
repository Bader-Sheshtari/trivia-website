'use client'

interface Props {
  message: string
  mood?: 'neutral' | 'happy' | 'sad' | 'excited'
}

const FACES: Record<NonNullable<Props['mood']>, string> = {
  neutral: '🎙️',
  happy: '😄',
  sad: '😟',
  excited: '🤩',
}

/** مقدّم البرنامج الافتراضي مع فقاعة كلام متحركة */
export default function HostCharacter({ message, mood = 'neutral' }: Props) {
  return (
    <div className="flex items-end gap-3" dir="rtl">
      <div className="relative shrink-0">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-kw-gold/70 bg-gradient-to-b from-kw-wood-light to-kw-wood-deep text-3xl shadow-glow-gold animate-float sm:h-16 sm:w-16">
          {FACES[mood]}
        </div>
        <span className="absolute -bottom-1 right-1/2 translate-x-1/2 rounded-full bg-kw-gold px-2 text-[10px] font-bold text-kw-wood-deep">
          المقدّم
        </span>
      </div>
      <div
        key={message}
        className="relative max-w-md animate-bubble-in rounded-2xl rounded-br-none border border-kw-gold/40 bg-kw-cream px-4 py-2 text-sm font-bold leading-relaxed text-kw-wood-deep shadow-lg sm:text-base"
      >
        {message}
        <span className="absolute -bottom-2 right-3 h-3 w-3 rotate-45 border-b border-l border-kw-gold/40 bg-kw-cream" />
      </div>
    </div>
  )
}
