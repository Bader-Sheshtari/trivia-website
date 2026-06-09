/**
 * مولّد مؤثرات صوتية باستخدام Web Audio API.
 * لا يتطلب ملفات صوتية خارجية — كل المؤثرات مُركّبة برمجياً كعناصر نائبة (placeholders).
 * يمكن استبدالها لاحقاً بملفات حقيقية في /public/sounds.
 */

export type SoundName =
  | 'tick'
  | 'correct'
  | 'wrong'
  | 'wheel'
  | 'victory'
  | 'buzzer'
  | 'click'
  | 'star'

let ctx: AudioContext | null = null
let muted = false

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  return ctx
}

export function setMuted(value: boolean) {
  muted = value
}

export function isMuted() {
  return muted
}

interface Tone {
  freq: number
  duration: number
  type?: OscillatorType
  delay?: number
  gain?: number
}

function playTones(tones: Tone[]) {
  const audio = getCtx()
  if (!audio || muted) return
  if (audio.state === 'suspended') audio.resume()
  const now = audio.currentTime
  tones.forEach(({ freq, duration, type = 'sine', delay = 0, gain = 0.18 }) => {
    const osc = audio.createOscillator()
    const g = audio.createGain()
    osc.type = type
    osc.frequency.value = freq
    g.gain.setValueAtTime(0, now + delay)
    g.gain.linearRampToValueAtTime(gain, now + delay + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration)
    osc.connect(g)
    g.connect(audio.destination)
    osc.start(now + delay)
    osc.stop(now + delay + duration + 0.02)
  })
}

const RECIPES: Record<SoundName, () => void> = {
  tick: () => playTones([{ freq: 880, duration: 0.05, type: 'square', gain: 0.08 }]),
  click: () => playTones([{ freq: 520, duration: 0.06, type: 'triangle', gain: 0.1 }]),
  correct: () =>
    playTones([
      { freq: 523, duration: 0.12, type: 'sine' },
      { freq: 659, duration: 0.12, type: 'sine', delay: 0.1 },
      { freq: 784, duration: 0.22, type: 'sine', delay: 0.2 },
    ]),
  wrong: () =>
    playTones([
      { freq: 200, duration: 0.18, type: 'sawtooth', gain: 0.16 },
      { freq: 140, duration: 0.28, type: 'sawtooth', delay: 0.12, gain: 0.16 },
    ]),
  wheel: () =>
    playTones(
      Array.from({ length: 10 }, (_, i) => ({
        freq: 400 + i * 40,
        duration: 0.05,
        type: 'square' as OscillatorType,
        delay: i * 0.06,
        gain: 0.07,
      })),
    ),
  victory: () =>
    playTones([
      { freq: 523, duration: 0.15, delay: 0 },
      { freq: 659, duration: 0.15, delay: 0.15 },
      { freq: 784, duration: 0.15, delay: 0.3 },
      { freq: 1046, duration: 0.4, delay: 0.45 },
    ]),
  buzzer: () =>
    playTones([
      { freq: 160, duration: 0.4, type: 'sawtooth', gain: 0.22 },
      { freq: 120, duration: 0.4, type: 'square', gain: 0.18 },
    ]),
  star: () => playTones([{ freq: 988, duration: 0.1, type: 'triangle', gain: 0.12 }]),
}

export function playSound(name: SoundName) {
  try {
    RECIPES[name]?.()
  } catch {
    /* تجاهل أي خطأ في الصوت */
  }
}
