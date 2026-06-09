import type { Question, Level } from '../types'

/** خلط مصفوفة بطريقة فيشر-ييتس (نسخة جديدة) */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** تجهيز طابور أسئلة مخلوط لمستوى محدد */
export function buildQuestionQueue(pool: Question[], level: Level): Question[] {
  return shuffle(pool.filter((q) => q.level === level))
}

/** التاريخ بصيغة عربية مختصرة */
export function formatDate(iso: string): string {
  try {
    const d = new Date(iso)
    return new Intl.DateTimeFormat('ar-KW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d)
  } catch {
    return iso
  }
}

export function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
