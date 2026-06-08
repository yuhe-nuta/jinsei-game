import { useEffect, useRef, useState } from 'react'
import { useGameStore, goToNextTurn } from '../store/gameStore'
import Board from '../components/Board/Board'
import Modal from '../components/UI/Modal'
import GameHeader from '../components/Game/GameHeader'
import ActionPanel from '../components/Game/ActionPanel'
import PlayerSidebar from '../components/Player/PlayerSidebar'
import CareerRouletteModal from '../components/Game/CareerRouletteModal'
import { SQUARES } from '../data/squares'

export default function GameScreen() {
  const {
    players, currentPlayerIndex, turnPhase, spinResult, effectResult,
    spin, confirmEffect, applyCareerRoulette,
  } = useGameStore()
  const currentPlayer = players[currentPlayerIndex]
  const square = currentPlayer ? SQUARES[currentPlayer.position] : null

  const [spinnerDone, setSpinnerDone] = useState(false)
  const prevPositionsRef = useRef<number[]>([])

  function handleSpin() {
    prevPositionsRef.current = players.map((p) => p.position)
    setSpinnerDone(false)
    spin()
  }

  const boardPlayers = spinnerDone
    ? players
    : players.map((p, i) => {
        const prev = prevPositionsRef.current[i]
        return prev !== undefined ? { ...p, position: prev } : p
      })

  useEffect(() => {
    if (turnPhase === 'next') {
      const timer = setTimeout(() => goToNextTurn(), 400)
      return () => clearTimeout(timer)
    }
  }, [turnPhase])

  const isCareerRoulette = turnPhase === 'effect' && spinnerDone && !!effectResult?.showCareerTable
  const showModal = turnPhase === 'effect' && spinnerDone && !!effectResult?.message && !effectResult.showCareerTable

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <GameHeader
        currentPlayerName={currentPlayer?.isFinished ? undefined : currentPlayer?.name}
      />

      <div className="flex flex-1 overflow-hidden">
        <PlayerSidebar players={players} currentPlayerIndex={currentPlayerIndex} />

        <main className="flex-1 overflow-auto p-4">
          <Board
            players={boardPlayers}
            currentPlayerPosition={boardPlayers[currentPlayerIndex]?.position ?? 0}
          />
        </main>

        <ActionPanel
          currentPlayer={currentPlayer ?? null}
          turnPhase={turnPhase}
          spinResult={spinResult}
          square={square}
          onSpin={handleSpin}
          onSpinEnd={() => setSpinnerDone(true)}
          onConfirm={confirmEffect}
        />
      </div>

      {isCareerRoulette && (
        <CareerRouletteModal
          transitNote={effectResult?.message || undefined}
          onConfirm={applyCareerRoulette}
        />
      )}

      {showModal && effectResult && (
        <Modal
          title={`📍 ${square?.label ?? 'イベント'}`}
          message={effectResult.message}
          onClose={confirmEffect}
        />
      )}
    </div>
  )
}
