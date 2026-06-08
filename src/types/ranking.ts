import type { PlayerColor } from './player'

export interface RankingPlayer {
  name: string
  color: PlayerColor
  rank: number
  money: number
  salary: number
  lifeCardCount: number
  lifeCardValue: number
  total: number
  isMarried: boolean
  children: number
}

export interface RankingEntry {
  id?: string
  roomCode: string
  winner: string
  players: RankingPlayer[]
  playedAt: number
}
