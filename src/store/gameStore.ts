import { create } from 'zustand'
import { type Player, type PlayerColor, INITIAL_MONEY, DEFAULT_SALARY, CAREERS, careerFromRoll } from '../types/player'
import type { GamePhase, TurnPhase } from '../types/game'
import { BOARD_SIZE, calcNewPosition, calcTransitSalary, applySquareEffect, advanceTurn } from './gameLogic'

interface GameStore {
  phase: GamePhase
  players: Player[]
  currentPlayerIndex: number
  turnPhase: TurnPhase
  spinResult: number | null
  effectResult: { message: string; moneyDelta?: number; moneyMultiplier?: number; moneySetTo?: number; lifeCardDelta?: number; setMarried?: boolean; childrenDelta?: number; careerAssigned?: Player['career']; salarySet?: number; setInsurance?: boolean; setRankedUp?: boolean; showCareerTable?: boolean } | null
  finishCount: number

  startSetup: () => void
  startGame: (configs: { name: string; color: PlayerColor }[]) => void
  spin: () => void
  confirmEffect: () => void
  applyCareerRoulette: (roll: number) => void
  goToResult: () => void
  resetGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'title',
  players: [],
  currentPlayerIndex: 0,
  turnPhase: 'spin',
  spinResult: null,
  effectResult: null,
  finishCount: 0,

  startSetup: () => set({ phase: 'setup' }),

  startGame: (configs) => {
    const players: Player[] = configs.map((c, i) => ({
      id: i,
      name: c.name,
      color: c.color,
      position: 0,
      money: INITIAL_MONEY,
      salary: DEFAULT_SALARY,
      career: 'none',
      isMarried: false,
      children: 0,
      lifeCardCount: 0,
      hasInsurance: false,
      isRankedUp: false,
      isFinished: false,
    }))
    set({
      phase: 'playing',
      players, currentPlayerIndex: 0, turnPhase: 'spin',
      spinResult: null, effectResult: null, finishCount: 0,
    })
  },

  spin: () => {
    const { players, currentPlayerIndex, finishCount } = get()
    const player = players[currentPlayerIndex]
    if (player.isFinished) { goToNextTurn(); return }

    const result = Math.floor(Math.random() * 10) + 1
    const newPosition = calcNewPosition(player.position, result)
    const isFinished = newPosition >= BOARD_SIZE - 1
    const finishOrder = isFinished ? finishCount + 1 : undefined

    const updatedPlayers = players.map((p, i) =>
      i === currentPlayerIndex ? { ...p, position: newPosition, isFinished, finishOrder } : p
    )
    const baseEffect = applySquareEffect({ ...player, position: newPosition }, newPosition)

    // 通過した給料日マスの給料を effectResult に加算
    const { total: transitSalary, count: transitCount } =
      calcTransitSalary(player.salary, player.position, newPosition)
    const effectResult = transitSalary > 0
      ? {
          ...baseEffect,
          moneyDelta: (baseEffect.moneyDelta ?? 0) + transitSalary,
          message: baseEffect.message
            ? `💴 給料日を${transitCount}回通過！+${transitSalary.toLocaleString()}円\n${baseEffect.message}`
            : `💴 給料日を${transitCount}回通過！+${transitSalary.toLocaleString()}円`,
        }
      : baseEffect

    set({
      spinResult: result,
      turnPhase: 'effect',
      players: updatedPlayers,
      effectResult,
      finishCount: isFinished ? finishCount + 1 : finishCount,
    })
  },

  confirmEffect: () => {
    const { players, currentPlayerIndex, effectResult } = get()
    if (!effectResult) { goToNextTurn(); return }

    const updatedPlayers = players.map((p, i) => {
      if (i !== currentPlayerIndex) return p

      let newMoney = p.money + (effectResult.moneyDelta ?? 0)
      if (effectResult.moneyMultiplier !== undefined) newMoney = Math.floor(p.money * effectResult.moneyMultiplier)
      if (effectResult.moneySetTo !== undefined) newMoney = effectResult.moneySetTo

      return {
        ...p,
        money: newMoney,
        lifeCardCount: p.lifeCardCount + (effectResult.lifeCardDelta ?? 0),
        isMarried: effectResult.setMarried ? true : p.isMarried,
        children: p.children + (effectResult.childrenDelta ?? 0),
        career: effectResult.careerAssigned ?? p.career,
        salary: effectResult.salarySet ?? p.salary,
        hasInsurance: effectResult.setInsurance ? true : p.hasInsurance,
        isRankedUp: effectResult.setRankedUp ? true : p.isRankedUp,
      }
    })
    set({ players: updatedPlayers, turnPhase: 'next', effectResult: null })
  },

  // 職業ルーレットで出た目を元に職業を確定する
  applyCareerRoulette: (roll: number) => {
    const { players, currentPlayerIndex, effectResult } = get()
    const careerType = careerFromRoll(roll)
    const career = CAREERS[careerType]
    const transitMoney = effectResult?.moneyDelta ?? 0
    const updatedPlayers = players.map((p, i) =>
      i === currentPlayerIndex
        ? { ...p, career: careerType, salary: career.salary, money: p.money + transitMoney }
        : p
    )
    set({ players: updatedPlayers, turnPhase: 'next' as TurnPhase, effectResult: null })
  },

  goToResult: () => set({ phase: 'result' }),

  resetGame: () =>
    set({
      phase: 'title', players: [], currentPlayerIndex: 0,
      turnPhase: 'spin', spinResult: null, effectResult: null, finishCount: 0,
    }),
}))

export function goToNextTurn() {
  useGameStore.setState((state) => {
    const { players } = state
    const allFinished = players.every((p) => p.isFinished)
    if (allFinished) return { phase: 'result' as GamePhase }
    const next = advanceTurn(players, state.currentPlayerIndex)
    return { currentPlayerIndex: next, turnPhase: 'spin' as TurnPhase, spinResult: null }
  })
}
