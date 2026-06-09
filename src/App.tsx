'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type {
  HallOfFameEntry,
  Level,
  PowerCardId,
  Question,
  Screen,
  TeamIndex,
  TeamState,
} from './types'
import {
  DEFAULT_TIME,
  HOST_LINES,
  SPEED_CHALLENGE_CHANCE,
  STARS_TO_WIN,
  WHEEL_EVERY,
} from './data/gameData'
import { QUESTIONS_BY_LEVEL } from './data/questions'
import { buildQuestionQueue, randomItem, shuffle, uid } from './utils/helpers'
import { playSound, setMuted, isMuted } from './utils/sound'
import { saveHallOfFameEntry } from './utils/hallOfFame'
import { fetchApiQuestions } from './utils/triviaApi'

import WelcomeScreen from './components/WelcomeScreen'
import TeamSetup from './components/TeamSetup'
import LevelSelector from './components/LevelSelector'
import GameBoard from './components/GameBoard'
import AnswerFeedbackModal from './components/AnswerFeedbackModal'
import BonusWheel from './components/BonusWheel'
import SpeedChallenge from './components/SpeedChallenge'
import WinnerScreen from './components/WinnerScreen'
import HallOfFame from './components/HallOfFame'
import type { WheelOutcome } from './types'

type Mood = 'neutral' | 'happy' | 'sad' | 'excited'
type Phase = 'playing' | 'feedback' | 'wheel' | 'speed'

const newTeam = (name: string): TeamState => ({
  name,
  score: 0,
  correct: 0,
  usedCards: [],
  doubleNext: false,
  freeCorrect: false,
  stealArmed: false,
})

const other = (t: TeamIndex): TeamIndex => (t === 0 ? 1 : 0)

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [teamNames, setTeamNames] = useState<[string, string]>(['الفريق الأخضر', 'الفريق الذهبي'])
  const [level, setLevel] = useState<Level>('easy')
  const [teams, setTeams] = useState<[TeamState, TeamState]>([
    newTeam('الفريق الأخضر'),
    newTeam('الفريق الذهبي'),
  ])
  const [currentTeam, setCurrentTeam] = useState<TeamIndex>(0)

  // أسئلة
  const queueRef = useRef<Question[]>([])
  const queueIndexRef = useRef(0)
  const [question, setQuestion] = useState<Question | null>(null)
  const [options, setOptions] = useState<string[]>([])
  const [questionNumber, setQuestionNumber] = useState(1)

  // حالة الإجابة
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [pointsAwarded, setPointsAwarded] = useState(0)

  // المؤقت
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME)
  const [timerRunning, setTimerRunning] = useState(false)

  // المراحل والنوافذ
  const [phase, setPhase] = useState<Phase>('playing')
  const isSpeedRef = useRef(false)
  const stealInProgressRef = useRef(false)

  // أعلام انتقال الدور المؤقتة
  const extraTurnRef = useRef(false)
  const skipOpponentRef = useRef(false)

  // المقدّم
  const [hostMessage, setHostMessage] = useState(HOST_LINES.welcome[0])
  const [hostMood, setHostMood] = useState<Mood>('neutral')

  // الفائز
  const [winnerIndex, setWinnerIndex] = useState<TeamIndex | null>(null)
  const [savedToHall, setSavedToHall] = useState(false)

  // تحميل الأسئلة من API
  const [loadingQuestions, setLoadingQuestions] = useState(false)

  const [muted, setMutedState] = useState(isMuted())

  const setHost = (msg: string, mood: Mood = 'neutral') => {
    setHostMessage(msg)
    setHostMood(mood)
  }

  // ===== المؤقت التنازلي =====
  useEffect(() => {
    if (!timerRunning) return
    if (timeLeft <= 0) return
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => window.clearTimeout(id)
  }, [timerRunning, timeLeft])

  // ===== تحميل سؤال جديد =====
  const loadQuestion = useCallback((_forTeam: TeamIndex) => {
    if (queueIndexRef.current >= queueRef.current.length) {
      queueRef.current = shuffle(queueRef.current)
      queueIndexRef.current = 0
    }
    const q = queueRef.current[queueIndexRef.current]
    queueIndexRef.current += 1

    isSpeedRef.current = false
    stealInProgressRef.current = false

    setQuestion(q)
    setOptions(shuffle(q.options))
    setSelectedAnswer(null)
    setAnswered(false)
    setIsCorrect(false)
    setTimedOut(false)
    setPointsAwarded(0)
    setTimeLeft(DEFAULT_TIME)

    const isSpeed = Math.random() < SPEED_CHALLENGE_CHANCE
    if (isSpeed) {
      isSpeedRef.current = true
      setPhase('speed')
      setTimerRunning(false)
      setHost(randomItem(HOST_LINES.speed), 'excited')
      playSound('buzzer')
    } else {
      setPhase('playing')
      setTimerRunning(true)
      setHost(randomItem(HOST_LINES.roundStart), 'neutral')
    }
  }, [])

  // ===== بدء اللعبة =====
  const startGame = async (lvl: Level) => {
    setLoadingQuestions(true)
    let questions = QUESTIONS_BY_LEVEL[lvl]
    try {
      const apiQuestions = await fetchApiQuestions(lvl, 50)
      if (apiQuestions.length > 0) questions = apiQuestions
    } catch {
      // fall back to local questions silently
    }
    setLoadingQuestions(false)

    const t: [TeamState, TeamState] = [newTeam(teamNames[0]), newTeam(teamNames[1])]
    setTeams(t)
    setLevel(lvl)
    setCurrentTeam(0)
    setQuestionNumber(1)
    setWinnerIndex(null)
    setSavedToHall(false)
    extraTurnRef.current = false
    skipOpponentRef.current = false
    queueRef.current = buildQuestionQueue(questions, lvl)
    queueIndexRef.current = 0
    setScreen('game')
    setHost(randomItem(HOST_LINES.welcome), 'happy')
    loadQuestion(0)
  }

  // أداة تعديل فريق
  const mutateTeam = (index: TeamIndex, fn: (t: TeamState) => TeamState) => {
    setTeams((prev) => {
      const copy: [TeamState, TeamState] = [prev[0], prev[1]]
      copy[index] = fn(prev[index])
      return copy
    })
  }

  // ===== حسم الإجابة =====
  const resolveAnswer = (option: string | null, didTimeout: boolean) => {
    setTimerRunning(false)
    const team = currentTeam
    const q = question!
    const correct = !didTimeout && option === q.correctAnswer
    const speed = isSpeedRef.current

    let pts = 0
    if (correct) {
      pts = teams[team].doubleNext ? 200 : 100
    } else if (speed && !didTimeout) {
      pts = -50
    }

    // تطبيق النقاط
    mutateTeam(team, (t) => ({
      ...t,
      score: Math.max(0, t.score + pts),
      correct: correct ? t.correct + 1 : t.correct,
      doubleNext: correct ? false : t.doubleNext,
    }))

    setSelectedAnswer(option)
    setIsCorrect(correct)
    setTimedOut(didTimeout)
    setPointsAwarded(pts)
    setAnswered(true)

    if (correct) {
      playSound('correct')
      playSound('star')
      setHost(randomItem(HOST_LINES.correct), 'happy')
    } else if (didTimeout) {
      playSound('wrong')
      setHost(randomItem(HOST_LINES.timeout), 'neutral')
    } else {
      playSound('wrong')
      setHost(randomItem(HOST_LINES.wrong), 'sad')
    }

    // فرصة السرقة: إذا أخطأ الفريق والخصم لديه بطاقة سرقة مفعّلة
    const opp = other(team)
    if (!correct && teams[opp].stealArmed && !stealInProgressRef.current) {
      stealInProgressRef.current = true
      mutateTeam(opp, (t) => ({ ...t, stealArmed: false }))
      window.setTimeout(() => {
        setCurrentTeam(opp)
        setAnswered(false)
        setSelectedAnswer(null)
        setTimedOut(false)
        setTimeLeft(DEFAULT_TIME)
        setTimerRunning(true)
        setPhase('playing')
        setHost(`فرصة السرقة! دور ${teams[opp].name} للإجابة 🥷`, 'excited')
        playSound('buzzer')
      }, 1200)
      return
    }

    // كشف الفوز
    const newCorrect = correct ? teams[team].correct + 1 : teams[team].correct
    if (newCorrect >= STARS_TO_WIN) {
      setWinnerIndex(team)
      window.setTimeout(() => finishGame(team), 1400)
      return
    }

    setPhase('feedback')
  }

  const handleAnswer = (option: string) => {
    if (answered) return
    playSound('click')
    resolveAnswer(option, false)
  }

  const handleTimeExpire = useCallback(() => {
    if (answered || phase !== 'playing') return
    resolveAnswer(null, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answered, phase, question, currentTeam, teams])

  // ===== تحدّي السرعة =====
  const handleBuzz = (team: TeamIndex) => {
    setCurrentTeam(team)
    setPhase('playing')
    setTimerRunning(true)
    setHost(`${teams[team].name} ضغط الجرس أولاً! الإجابة الآن ⚡`, 'excited')
  }

  // ===== بطاقات القوة =====
  const handleUsePowerCard = (id: PowerCardId) => {
    if (answered) return
    const team = currentTeam
    if (teams[team].usedCards.includes(id)) return
    playSound('click')
    mutateTeam(team, (t) => ({ ...t, usedCards: [...t.usedCards, id] }))

    switch (id) {
      case 'removeTwo': {
        const q = question!
        const wrong = options.filter((o) => o !== q.correctAnswer)
        const keepWrong = randomItem(wrong)
        setOptions((prev) => prev.filter((o) => o === q.correctAnswer || o === keepWrong))
        setHost('تم حذف إجابتين خاطئتين ✂️', 'neutral')
        break
      }
      case 'replaceQuestion': {
        setHost('تم استبدال السؤال 🔄', 'neutral')
        loadQuestion(team)
        break
      }
      case 'passToOpponent': {
        const opp = other(team)
        setCurrentTeam(opp)
        setTimeLeft(DEFAULT_TIME)
        setTimerRunning(true)
        setHost(`تم تحويل السؤال إلى ${teams[opp].name} ↪️`, 'neutral')
        break
      }
      case 'doublePoints': {
        mutateTeam(team, (t) => ({ ...t, doubleNext: true }))
        setHost('الإجابة الصحيحة القادمة بنقاط مضاعفة! ✖️2', 'excited')
        break
      }
      case 'steal': {
        mutateTeam(team, (t) => ({ ...t, stealArmed: true }))
        setHost('بطاقة السرقة جاهزة! إذا أخطأ الخصم ستحصل على فرصة 🥷', 'neutral')
        break
      }
    }
  }

  // ===== الانتقال للسؤال التالي بعد التغذية الراجعة =====
  const advanceTurnAndLoad = () => {
    let next = other(currentTeam)
    if (extraTurnRef.current || skipOpponentRef.current) {
      next = currentTeam
    }
    extraTurnRef.current = false
    skipOpponentRef.current = false
    setCurrentTeam(next)
    loadQuestion(next)
  }

  const handleNext = () => {
    const nextQN = questionNumber + 1
    setQuestionNumber(nextQN)
    // عجلة المكافآت كل 5 أسئلة
    if ((nextQN - 1) % WHEEL_EVERY === 0) {
      setPhase('wheel')
      setHost(randomItem(HOST_LINES.wheel), 'excited')
      return
    }
    advanceTurnAndLoad()
  }

  // ===== نتيجة عجلة المكافآت =====
  const handleWheelResult = (outcome: WheelOutcome) => {
    const team = currentTeam
    let causedWin = false
    switch (outcome.id) {
      case 'bonus100':
        mutateTeam(team, (t) => ({ ...t, score: t.score + 100 }))
        break
      case 'doubleNext':
        mutateTeam(team, (t) => ({ ...t, doubleNext: true }))
        break
      case 'extraTurn':
        extraTurnRef.current = true
        break
      case 'skipOpponent':
        skipOpponentRef.current = true
        break
      case 'freeCorrect': {
        const newCorrect = teams[team].correct + 1
        mutateTeam(team, (t) => ({ ...t, correct: t.correct + 1, score: t.score + 100 }))
        playSound('star')
        if (newCorrect >= STARS_TO_WIN) {
          causedWin = true
          setWinnerIndex(team)
          window.setTimeout(() => finishGame(team), 1200)
        }
        break
      }
      case 'loseTurn':
        extraTurnRef.current = false
        skipOpponentRef.current = false
        break
    }
    if (!causedWin) advanceTurnAndLoad()
  }

  // ===== إنهاء اللعبة =====
  const finishGame = (winTeam: TeamIndex) => {
    setTimerRunning(false)
    setWinnerIndex(winTeam)
    setHost(randomItem(HOST_LINES.winner), 'excited')
    setScreen('winner')
  }

  const quitToWinnerOrHome = () => {
    // إنهاء يدوي: الفائز هو صاحب النقاط الأعلى
    const w: TeamIndex = teams[0].correct === teams[1].correct
      ? teams[0].score >= teams[1].score ? 0 : 1
      : teams[0].correct > teams[1].correct ? 0 : 1
    finishGame(w)
  }

  const handleSaveHall = () => {
    if (winnerIndex === null || savedToHall) return
    const w = teams[winnerIndex]
    const entry: HallOfFameEntry = {
      id: uid(),
      team1Name: teams[0].name,
      team2Name: teams[1].name,
      winnerName: w.name,
      winnerScore: w.score,
      winnerCorrect: w.correct,
      level,
      date: new Date().toISOString(),
    }
    saveHallOfFameEntry(entry)
    setSavedToHall(true)
    playSound('correct')
  }

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    setMutedState(next)
  }

  // ===== العرض =====
  return (
    <div className="min-h-screen">
      {loadingQuestions && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-kw-green-deep/95 backdrop-blur" dir="rtl">
          <div className="animate-pulse-strong text-6xl">🎯</div>
          <p className="mt-4 text-xl font-bold text-kw-gold-light">جارٍ تحميل الأسئلة…</p>
          <p className="mt-1 text-sm text-kw-cream/60">يتم جلب الأسئلة من قاعدة البيانات</p>
        </div>
      )}
      {/* زر كتم الصوت العائم */}
      {screen === 'game' && (
        <button
          onClick={toggleMute}
          className="fixed bottom-4 left-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-kw-gold/40 bg-kw-wood-deep/80 text-lg text-kw-gold-light shadow-lg backdrop-blur hover:bg-kw-gold/20"
          title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      )}

      {screen === 'welcome' && (
        <WelcomeScreen
          onStart={() => setScreen('teamSetup')}
          onHallOfFame={() => setScreen('hallOfFame')}
        />
      )}

      {screen === 'teamSetup' && (
        <TeamSetup
          initial={teamNames}
          onConfirm={(names) => {
            setTeamNames(names)
            setScreen('levelSelect')
          }}
          onBack={() => setScreen('welcome')}
        />
      )}

      {screen === 'levelSelect' && (
        <LevelSelector
          teamNames={teamNames}
          onSelect={startGame}
          onBack={() => setScreen('teamSetup')}
        />
      )}

      {screen === 'game' && question && (
        <>
          <GameBoard
            teams={teams}
            currentTeam={currentTeam}
            level={level}
            questionNumber={questionNumber}
            question={question}
            options={options}
            timeLeft={timeLeft}
            timerTotal={DEFAULT_TIME}
            timerRunning={timerRunning && phase === 'playing'}
            selectedAnswer={selectedAnswer}
            answered={answered}
            hostMessage={hostMessage}
            hostMood={hostMood}
            doubleActive={teams[currentTeam].doubleNext}
            onAnswer={handleAnswer}
            onTimeExpire={handleTimeExpire}
            onUsePowerCard={handleUsePowerCard}
            onQuit={quitToWinnerOrHome}
          />

          {phase === 'speed' && (
            <SpeedChallenge
              team1Name={teams[0].name}
              team2Name={teams[1].name}
              onBuzz={handleBuzz}
            />
          )}

          {phase === 'feedback' && (
            <AnswerFeedbackModal
              question={question}
              selectedAnswer={selectedAnswer}
              isCorrect={isCorrect}
              timedOut={timedOut}
              pointsAwarded={pointsAwarded}
              isLast={false}
              onNext={handleNext}
            />
          )}

          {phase === 'wheel' && (
            <BonusWheel teamName={teams[currentTeam].name} onResult={handleWheelResult} />
          )}
        </>
      )}

      {screen === 'winner' && winnerIndex !== null && (
        <WinnerScreen
          winner={teams[winnerIndex]}
          loser={teams[other(winnerIndex)]}
          onPlayAgain={() => {
            setScreen('levelSelect')
            setHost(randomItem(HOST_LINES.welcome), 'happy')
          }}
          onHallOfFame={() => setScreen('hallOfFame')}
          savedToHall={savedToHall}
          onSave={handleSaveHall}
        />
      )}

      {screen === 'hallOfFame' && <HallOfFame onBack={() => setScreen('welcome')} />}
    </div>
  )
}
