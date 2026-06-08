import { useEffect, useRef } from 'react'
import { useGameStore } from '../store/gameStore'
import { type Player } from '../types/player'
import { LIFE_CARD_AVG_VALUE } from '../data/lifeCards'
import { saveRanking } from '../lib/rankingService'
import Button from '../components/UI/Button'
import ResultPlayerCard from '../components/Result/ResultPlayerCard'

const LIFE_CARD_VALUE = LIFE_CARD_AVG_VALUE

function calcTotal(player: Player): number {
  return player.money + player.lifeCardCount * LIFE_CARD_VALUE
}

export default function ResultScreen() {
  const { players, resetGame } = useGameStore()
  const saved = useRef(false)

  const ranked = [...players].sort((a, b) => calcTotal(b) - calcTotal(a))

  useEffect(() => {
    if (saved.current || players.length === 0) return
    saved.current = true

    saveRanking({
      roomCode: `LOCAL-${Date.now()}`,
      winner: ranked[0].name,
      players: ranked.map((p, i) => ({
        name: p.name,
        color: p.color,
        rank: i + 1,
        money: p.money,
        salary: p.salary,
        lifeCardCount: p.lifeCardCount,
        lifeCardValue: p.lifeCardCount * LIFE_CARD_VALUE,
        total: calcTotal(p),
        isMarried: p.isMarried,
        children: p.children,
      })),
      playedAt: Date.now(),
    }).catch(console.error)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🏆</div>
          <h2 className="text-3xl font-black text-gray-800">最終結果</h2>
        </div>

        <div className="space-y-3 mb-8">
          {ranked.map((player, i) => (
            <ResultPlayerCard
              key={player.id}
              player={player}
              rank={i}
              total={calcTotal(player)}
              lifeValue={player.lifeCardCount * LIFE_CARD_VALUE}
            />
          ))}
        </div>

        <div className="text-center space-y-3">
          <div className="text-lg font-bold text-gray-700">
            優勝：{ranked[0].name} さん！🎉
          </div>
          <Button size="lg" onClick={resetGame} className="w-full">
            もう一度遊ぶ
          </Button>
        </div>
      </div>
    </div>
  )
}
