import type { Level, Question } from '../types'
import { uid } from './helpers'

interface ApiResult {
  type: string
  difficulty: string
  category: string
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

interface ApiResponse {
  response_code: number
  results: ApiResult[]
}

/** Decode HTML entities (e.g. &amp; &#039;) returned by the API */
function decodeHtml(html: string): string {
  if (typeof document === 'undefined') return html
  const el = document.createElement('textarea')
  el.innerHTML = html
  return el.value
}

/**
 * Fetch multiple-choice questions from Open Trivia DB.
 * Falls back to an empty array on network/API errors (caller handles fallback).
 */
export async function fetchApiQuestions(level: Level, amount = 50): Promise<Question[]> {
  const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${level}&type=multiple`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`OpenTDB HTTP ${res.status}`)
  const data: ApiResponse = await res.json()
  if (data.response_code !== 0) throw new Error(`OpenTDB response_code ${data.response_code}`)

  return data.results.map((r): Question => {
    const correctAnswer = decodeHtml(r.correct_answer)
    const options = [correctAnswer, ...r.incorrect_answers.map(decodeHtml)]
    return {
      id: uid(),
      level: r.difficulty as Level,
      category: decodeHtml(r.category),
      type: 'text',
      question: decodeHtml(r.question),
      options,
      correctAnswer,
      explanation: '',
    }
  })
}
