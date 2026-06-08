import { type Player } from '../../types/player'
import type { TurnPhase } from '../../types/game'
import type { Square } from '../../types/board'
import Spinner from '../Spinner/Spinner'
import SquareInfo from './SquareInfo'
import Button from '../UI/Button'
import PlayerAvatar from '../Player/PlayerAvatar'

interface Props {
  currentPlayer: Player | null
  turnPhase: TurnPhase
  spinResult: number | null
  square: Square | null
  onSpin: () => void
  onSpinEnd: () => void
  onConfirm: () => void
}

export default function ActionPanel({ currentPlayer, turnPhase, spinResult, square, onSpin, onSpinEnd, onConfirm }: Props) {
  return (
    <aside className="w-52 flex-shrink-0 bg-white/80 border-l border-amber-200 p-4 flex flex-col gap-4">
      {/* 現在のプレイヤー */}
      <div className="bg-indigo-50 rounded-xl p-3 text-center">
        {currentPlayer && (
          <div className="flex flex-col items-center gap-1">
            <PlayerAvatar player={currentPlayer} size="lg" />
            <p className="font-bold text-gray-800 text-sm">{currentPlayer.name}</p>
            <p className="text-xs text-gray-500">の番</p>
          </div>
        )}
      </div>

      {/* ルーレット */}
      <Spinner
        onSpin={onSpin}
        onSpinEnd={onSpinEnd}
        result={spinResult}
        disabled={turnPhase !== 'spin' || !!currentPlayer?.isFinished}
      />

      {/* 止まったマス情報 */}
      {spinResult !== null && square && <SquareInfo square={square} />}

      {/* 確認ボタン */}
      {turnPhase === 'effect' && (
        <Button onClick={onConfirm} className="w-full">確認</Button>
      )}

      {turnPhase === 'next' && (
        <div className="text-center text-sm text-gray-500 animate-pulse">次のプレイヤーへ…</div>
      )}
    </aside>
  )
}
