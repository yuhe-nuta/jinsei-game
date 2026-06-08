export type SquareType =
  | 'start'
  | 'goal'
  | 'career_roulette'
  | 'career_rankup'
  | 'bonus'
  | 'career_event'
  | 'insurance'
  | 'disaster'
  | 'fraud'
  | 'big_failure'
  | 'marriage'
  | 'baby'
  | 'salary'
  | 'pay'
  | 'receive'
  | 'stop'
  | 'blank'

export interface Square {
  id: number
  type: SquareType
  label: string
  description: string
  moneyAmount?: number
}

export const SQUARE_COLORS: Record<SquareType, string> = {
  start:          'bg-green-500 text-white',
  goal:           'bg-yellow-400 text-yellow-900',
  career_roulette:'bg-blue-600 text-white',
  career_rankup:  'bg-indigo-600 text-white',
  bonus:          'bg-orange-400 text-white',
  career_event:   'bg-cyan-500 text-white',
  insurance:      'bg-teal-400 text-white',
  disaster:       'bg-red-600 text-white',
  fraud:          'bg-red-800 text-white',
  big_failure:    'bg-gray-800 text-white',
  marriage:       'bg-pink-400 text-white',
  baby:           'bg-rose-300 text-white',
  salary:         'bg-amber-400 text-amber-900',
  pay:            'bg-red-400 text-white',
  receive:        'bg-emerald-400 text-white',
  stop:           'bg-gray-500 text-white',
  blank:          'bg-gray-100 text-gray-600',
}

export const SQUARE_ICONS: Record<SquareType, string> = {
  start:          '🚀',
  goal:           '🏆',
  career_roulette:'💼',
  career_rankup:  '⬆️',
  bonus:          '🎁',
  career_event:   '⭐',
  insurance:      '🛡️',
  disaster:       '🔥',
  fraud:          '⚠️',
  big_failure:    '💀',
  marriage:       '💒',
  baby:           '👶',
  salary:         '💴',
  pay:            '💸',
  receive:        '💰',
  stop:           '🛑',
  blank:          '',
}
