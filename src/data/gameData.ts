import type { Level, PowerCard, WheelOutcome } from '../types'

export const LEVELS: {
  id: Level
  title: string
  description: string
  color: string
  icon: string
}[] = [
  {
    id: 'easy',
    title: 'سهل',
    description: 'أسئلة تأسيسية عن رموز الكويت وحكامها وأساسيات الدستور. مناسبة للجميع.',
    color: 'from-kw-green-light to-kw-green',
    icon: '🟢',
  },
  {
    id: 'medium',
    title: 'متوسط',
    description: 'أسئلة عن مجلس الأمة والحياة النيابية ومواد الدستور وأحداث سياسية مهمة.',
    color: 'from-kw-gold-light to-kw-gold',
    icon: '🟡',
  },
  {
    id: 'hard',
    title: 'صعب',
    description: 'تحدٍّ متقدّم في تفاصيل الدستور والسلطات والرقابة البرلمانية والتاريخ الدقيق.',
    color: 'from-kw-red-light to-kw-red',
    icon: '🔴',
  },
]

export const LEVEL_LABEL: Record<Level, string> = {
  easy: 'سهل',
  medium: 'متوسط',
  hard: 'صعب',
}

export const POWER_CARDS: PowerCard[] = [
  {
    id: 'removeTwo',
    title: 'حذف إجابتين',
    description: 'احذف إجابتين خاطئتين من الخيارات.',
    icon: '✂️',
  },
  {
    id: 'replaceQuestion',
    title: 'استبدال السؤال',
    description: 'استبدل السؤال الحالي بسؤال آخر من نفس المستوى.',
    icon: '🔄',
  },
  {
    id: 'passToOpponent',
    title: 'تحويل السؤال للخصم',
    description: 'حوّل السؤال الحالي إلى الفريق المنافس.',
    icon: '↪️',
  },
  {
    id: 'doublePoints',
    title: 'مضاعفة النقاط',
    description: 'الإجابة الصحيحة القادمة تساوي 200 نقطة.',
    icon: '✖️2️⃣',
  },
  {
    id: 'steal',
    title: 'فرصة السرقة',
    description: 'إذا أخطأ الخصم، يمكنك سرقة السؤال.',
    icon: '🥷',
  },
]

export const WHEEL_OUTCOMES: WheelOutcome[] = [
  {
    id: 'bonus100',
    label: '+100 نقطة',
    description: 'حصل فريقك على 100 نقطة إضافية فوراً!',
    color: '#0e6b3f',
    icon: '💰',
  },
  {
    id: 'doubleNext',
    label: 'مضاعفة السؤال',
    description: 'سؤالك القادم بنقاط مضاعفة (200 نقطة).',
    color: '#c9a227',
    icon: '✖️2',
  },
  {
    id: 'extraTurn',
    label: 'دور إضافي',
    description: 'تلعب دوراً إضافياً قبل أن ينتقل الدور للخصم.',
    color: '#3a6e78',
    icon: '🔁',
  },
  {
    id: 'skipOpponent',
    label: 'تخطّي الخصم',
    description: 'يُحرم الفريق المنافس من دوره القادم.',
    color: '#c41e3a',
    icon: '⛔',
  },
  {
    id: 'freeCorrect',
    label: 'إجابة صحيحة مجانية',
    description: 'إجابة صحيحة مضمونة تُحتسب لك مباشرة!',
    color: '#0a4429',
    icon: '🎁',
  },
  {
    id: 'loseTurn',
    label: 'خسارة الدور',
    description: 'للأسف! ينتقل الدور مباشرة إلى الخصم.',
    color: '#3a2414',
    icon: '😬',
  },
]

/** Number of correct answers required to win */
export const STARS_TO_WIN = 15

/** Default seconds per question */
export const DEFAULT_TIME = 20

/** A bonus wheel appears after every N questions played */
export const WHEEL_EVERY = 5

/** Probability that any given question is flagged as a speed challenge */
export const SPEED_CHALLENGE_CHANCE = 0.18

export const HOST_LINES = {
  welcome: [
    'أهلاً بكم في تحدي الدستور! استعدوا لمنافسة وطنية مثيرة 🇰🇼',
    'مرحباً بالفريقين! اليوم نختبر معرفتكم بدستور الكويت وتاريخها.',
  ],
  roundStart: [
    'بسم الله نبدأ! ركّزوا جيداً ولا تستعجلوا.',
    'سؤال جديد على الطاولة… من سيكون الأسرع؟',
    'حان وقت المعرفة! بالتوفيق للجميع.',
  ],
  correct: [
    'إجابة موفّقة! أحسنتم 👏',
    'ممتاز! معلومة في محلّها.',
    'رائع! نقاط تُضاف لرصيدكم.',
    'إجابة الأبطال! استمروا.',
  ],
  wrong: [
    'للأسف ليست الإجابة الصحيحة… لا بأس، التعلّم جزء من اللعبة.',
    'قريبة لكنها خاطئة! خذوا منها فائدة.',
    'لم توفّقوا هذه المرة، لكن الفرصة قادمة.',
  ],
  timeout: [
    'انتهى الوقت! دعونا نكشف الإجابة الصحيحة.',
    'الوقت لا يرحم! ننتقل للإجابة الصحيحة.',
  ],
  wheel: [
    'عجلة الحظ تدور! ماذا سيحالف الفريق؟ 🎡',
    'استعدوا لمكافأة العجلة الدوّارة!',
  ],
  speed: [
    'تحدّي السرعة! أول من يضغط الجرس يجيب ⚡',
    'سرعة وذكاء! من سيخطف السؤال؟',
  ],
  winner: [
    'وأخيراً لدينا فريق فائز! تهانينا الحارة 🏆',
    'مبروك للأبطال! أداء يستحق التقدير.',
  ],
}
