export type PlayerColor = 'blue' | 'red' | 'green' | 'yellow' | 'purple' | 'pink'

export type CareerType =
  | 'none'
  | 'salaryman'
  | 'architect'
  | 'lawyer'
  | 'doctor'
  | 'musician'
  | 'athlete'
  | 'entrepreneur'
  | 'chef'

export interface CareerInfo {
  type: CareerType
  name: string
  salary: number
  category: 'stable' | 'high_risk'
  rankedUpTitle: string
}

export const CAREERS: Record<CareerType, CareerInfo> = {
  none:         { type: 'none',         name: '未定',          salary: 0,      category: 'stable',    rankedUpTitle: '' },
  salaryman:    { type: 'salaryman',    name: 'サラリーマン',  salary: 20_000, category: 'stable',    rankedUpTitle: '取締役' },
  architect:    { type: 'architect',    name: '建築家',        salary: 25_000, category: 'stable',    rankedUpTitle: '世界的建築家' },
  lawyer:       { type: 'lawyer',       name: '弁護士',        salary: 30_000, category: 'stable',    rankedUpTitle: '有名法律事務所代表' },
  doctor:       { type: 'doctor',       name: '医者',          salary: 35_000, category: 'stable',    rankedUpTitle: '大学病院院長' },
  musician:     { type: 'musician',     name: '音楽家',        salary: 15_000, category: 'high_risk', rankedUpTitle: '国民的ミュージシャン' },
  athlete:      { type: 'athlete',      name: 'スポーツ選手',  salary: 20_000, category: 'high_risk', rankedUpTitle: '世界的スター選手' },
  entrepreneur: { type: 'entrepreneur', name: '起業家',        salary: 10_000, category: 'high_risk', rankedUpTitle: '上場企業社長' },
  chef:         { type: 'chef',         name: '料理人',        salary: 18_000, category: 'high_risk', rankedUpTitle: '外食チェーン創業者' },
}

const CAREER_BY_ROLL: CareerType[] = [
  'salaryman', 'architect', 'lawyer', 'doctor',
  'musician', 'athlete', 'entrepreneur', 'chef',
  'salaryman', 'doctor',
]

export function careerFromRoll(roll: number): CareerType {
  return CAREER_BY_ROLL[roll - 1]
}

export interface Player {
  id: number
  name: string
  color: PlayerColor
  position: number
  money: number
  salary: number
  career: CareerType
  isMarried: boolean
  children: number
  lifeCardCount: number
  hasInsurance: boolean
  isRankedUp: boolean
  isFinished: boolean
  finishOrder?: number
}

export const COLOR_HEX: Record<PlayerColor, string> = {
  blue:   '#3B82F6',
  red:    '#EF4444',
  green:  '#22C55E',
  yellow: '#CA8A04',
  purple: '#A855F7',
  pink:   '#EC4899',
}

export const COLOR_LABEL: Record<PlayerColor, string> = {
  blue: '青', red: '赤', green: '緑', yellow: '黄', purple: '紫', pink: 'ピンク',
}

export const ALL_COLORS: PlayerColor[] = ['blue', 'red', 'green', 'yellow', 'purple', 'pink']

export const INITIAL_MONEY = 50_000
export const DEFAULT_SALARY = 0
