'use client'

interface Props {
  onStart: () => void
  onHallOfFame: () => void
}

/** الشاشة الترحيبية */
export default function WelcomeScreen({ onStart, onHallOfFame }: Props) {
  return (
    <div className="bg-parliament relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6 text-center" dir="rtl">
      {/* أضواء المسرح */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-96 w-40 -rotate-12 bg-gradient-to-b from-kw-gold/20 to-transparent blur-2xl animate-spotlight-sweep" />
        <div className="absolute right-1/4 top-0 h-96 w-40 rotate-12 bg-gradient-to-b from-kw-green-light/20 to-transparent blur-2xl animate-spotlight-sweep" />
      </div>

      {/* شريط العلم */}
      <div className="absolute right-0 top-0 flex h-2 w-full">
        <div className="flex-1 bg-kw-green" />
        <div className="flex-1 bg-kw-cream" />
        <div className="flex-1 bg-kw-red" />
      </div>

      <div className="relative z-10 animate-slide-up">
        <div className="mb-4 inline-block rounded-full border border-kw-gold/40 bg-black/30 px-5 py-1 text-sm font-bold text-kw-gold-light">
          🇰🇼 مسابقة برلمانية تلفزيونية
        </div>
        <h1 className="text-5xl font-black leading-tight gold-text drop-shadow-lg sm:text-7xl">
          تحدّي الدستور
        </h1>
        <p className="mt-3 text-lg font-bold text-kw-cream sm:text-2xl">
          رحلة معرفية في دستور الكويت ومجلس الأمة وتاريخها السياسي
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-kw-cream/80 sm:text-base">
          مسابقة حماسية بين فريقين، أسئلة متدرّجة الصعوبة، بطاقات قوة، عجلة مكافآت، وتحدّيات سرعة —
          تعلّم وتنافس في أجواء قبّة البرلمان.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={onStart} className="btn-primary text-2xl">
            ابدأ اللعبة 🎮
          </button>
          <button onClick={onHallOfFame} className="btn-ghost text-lg">
            🏆 قاعة المشاهير
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 text-xs text-kw-cream/50">
        نموذج أوّلي تعليمي — كل المعلومات لأغراض المسابقة الثقافية
      </div>
    </div>
  )
}
