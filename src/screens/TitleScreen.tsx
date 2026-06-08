import { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import Button from '../components/UI/Button'
import RankingScreen from './RankingScreen'

export default function TitleScreen() {
  const startSetup = useGameStore((s) => s.startSetup)
  const [showRanking, setShowRanking] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 flex flex-col items-center justify-center gap-8">
      <div className="text-center">
        <div className="text-8xl mb-4">🎲</div>
        <h1 className="text-6xl font-black text-white drop-shadow-lg tracking-tight mb-2">
          人生ゲーム
        </h1>
        <p className="text-white/80 text-xl">みんなで楽しく！人生を歩もう</p>
      </div>

      <div className="bg-white/20 backdrop-blur rounded-2xl p-8 flex flex-col items-center gap-4 shadow-xl">
        <div className="text-white text-center text-sm space-y-1">
          <p>🎯 ルーレットを回して人生を進もう</p>
          <p>💰 お金を稼いで豊かな人生を送ろう</p>
          <p>⭐ 人生カードを集めて最高得点を目指せ！</p>
        </div>
        <Button size="lg" onClick={startSetup} className="w-full text-xl px-12">
          🎮 ゲームスタート
        </Button>
        <button
          onClick={() => setShowRanking(true)}
          className="text-white/70 hover:text-white text-sm underline"
        >
          🏆 ランキングを見る
        </button>
      </div>

      <p className="text-white/60 text-xs">2〜6人で遊べます</p>

      {showRanking && <RankingScreen onClose={() => setShowRanking(false)} />}
    </div>
  )
}
