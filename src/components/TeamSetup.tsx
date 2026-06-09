'use client'

import { useState } from 'react'

interface Props {
  initial: [string, string]
  onConfirm: (names: [string, string]) => void
  onBack: () => void
}

/** شاشة إدخال أسماء الفريقين */
export default function TeamSetup({ initial, onConfirm, onBack }: Props) {
  const [t1, setT1] = useState(initial[0])
  const [t2, setT2] = useState(initial[1])

  const name1 = t1.trim() || 'الفريق الأخضر'
  const name2 = t2.trim() || 'الفريق الذهبي'
  const valid = name1 !== name2

  return (
    <div className="bg-stage flex min-h-screen items-center justify-center p-6" dir="rtl">
      <div className="w-full max-w-2xl animate-slide-up panel border-2 p-6 sm:p-8">
        <h2 className="text-center text-3xl font-black gold-text sm:text-4xl">إعداد الفريقين</h2>
        <p className="mt-2 text-center text-sm text-kw-cream/75">أدخل اسم كل فريق قبل انطلاق المنافسة</p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-kw-green-light/50 bg-kw-green/15 p-4">
            <label className="mb-2 block text-sm font-bold text-kw-green-light">🟢 الفريق الأول</label>
            <input
              value={t1}
              onChange={(e) => setT1(e.target.value)}
              maxLength={20}
              placeholder="الفريق الأخضر"
              className="w-full rounded-xl border border-kw-green-light/40 bg-kw-wood-deep/60 px-4 py-3 text-center text-lg font-bold text-kw-cream outline-none placeholder:text-kw-cream/40 focus:border-kw-gold"
            />
          </div>
          <div className="rounded-2xl border border-kw-gold/50 bg-kw-gold/10 p-4">
            <label className="mb-2 block text-sm font-bold text-kw-gold-light">🟡 الفريق الثاني</label>
            <input
              value={t2}
              onChange={(e) => setT2(e.target.value)}
              maxLength={20}
              placeholder="الفريق الذهبي"
              className="w-full rounded-xl border border-kw-gold/40 bg-kw-wood-deep/60 px-4 py-3 text-center text-lg font-bold text-kw-cream outline-none placeholder:text-kw-cream/40 focus:border-kw-gold"
            />
          </div>
        </div>

        {!valid && (
          <p className="mt-4 text-center text-sm font-bold text-kw-red-light">
            يجب أن يكون لكل فريق اسم مختلف.
          </p>
        )}

        <div className="mt-8 flex flex-col-reverse items-center justify-center gap-3 sm:flex-row">
          <button onClick={onBack} className="btn-ghost">رجوع</button>
          <button
            onClick={() => onConfirm([name1, name2])}
            disabled={!valid}
            className="btn-primary text-xl"
          >
            اختيار المستوى ←
          </button>
        </div>
      </div>
    </div>
  )
}
