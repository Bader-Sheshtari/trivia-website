export type Level = 'easy' | 'medium' | 'hard'

export type QuestionType = 'text' | 'image'

export interface Question {
  id: string
  level: Level
  category: string
  type: QuestionType
  question: string
  options: string[]
  correctAnswer: string
  image?: string
  explanation: string
}

export type PowerCardId =
  | 'removeTwo'
  | 'replaceQuestion'
  | 'passToOpponent'
  | 'doublePoints'
  | 'steal'

export interface PowerCard {
  id: PowerCardId
  title: string
  description: string
  icon: string
}

export type WheelOutcomeId =
  | 'bonus100'
  | 'doubleNext'
  | 'extraTurn'
  | 'skipOpponent'
  | 'freeCorrect'
  | 'loseTurn'

export interface WheelOutcome {
  id: WheelOutcomeId
  label: string
  description: string
  color: string
  icon: string
}

export interface TeamState {
  name: string
  score: number
  correct: number
  /** power cards already used this game */
  usedCards: PowerCardId[]
  /** next correct answer worth 200 (from doublePoints card or wheel) */
  doubleNext: boolean
  /** a guaranteed free correct answer available (from wheel) */
  freeCorrect: boolean
  /** steal card armed: if the opponent answers wrong, this team steals the question */
  stealArmed: boolean
}

export type TeamIndex = 0 | 1

export interface HallOfFameEntry {
  id: string
  team1Name: string
  team2Name: string
  winnerName: string
  winnerScore: number
  winnerCorrect: number
  level: Level
  date: string
}

export type Screen =
  | 'welcome'
  | 'teamSetup'
  | 'levelSelect'
  | 'game'
  | 'winner'
  | 'hallOfFame'
