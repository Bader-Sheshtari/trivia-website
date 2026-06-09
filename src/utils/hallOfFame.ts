import type { HallOfFameEntry } from '../types'

const KEY = 'kw_trivia_hall_of_fame_v1'

export function loadHallOfFame(): HallOfFameEntry[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as HallOfFameEntry[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveHallOfFameEntry(entry: HallOfFameEntry): HallOfFameEntry[] {
  const list = loadHallOfFame()
  list.push(entry)
  // ترتيب تنازلي حسب النقاط ثم الإجابات الصحيحة، والاحتفاظ بأفضل 10
  list.sort((a, b) => b.winnerScore - a.winnerScore || b.winnerCorrect - a.winnerCorrect)
  const top = list.slice(0, 10)
  try {
    localStorage.setItem(KEY, JSON.stringify(top))
  } catch {
    /* تجاهل أخطاء التخزين */
  }
  return top
}

export function clearHallOfFame(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* تجاهل */
  }
}
