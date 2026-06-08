import type { CareerType } from './player'

export type GamePhase = 'title' | 'setup' | 'playing' | 'result'
export type TurnPhase = 'spin' | 'moving' | 'effect' | 'next'

export interface EffectResult {
  message: string
  moneyDelta?: number
  moneyMultiplier?: number
  moneySetTo?: number
  lifeCardDelta?: number
  setMarried?: boolean
  childrenDelta?: number
  careerAssigned?: CareerType
  salarySet?: number
  setInsurance?: boolean
  setRankedUp?: boolean
  showCareerTable?: boolean
}
