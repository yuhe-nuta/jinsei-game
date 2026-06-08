import { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { type PlayerColor, ALL_COLORS } from '../types/player'
import Button from '../components/UI/Button'
import PlayerCountSelector from '../components/Setup/PlayerCountSelector'
import PlayerConfigRow from '../components/Setup/PlayerConfigRow'

interface PlayerConfig {
  name: string
  color: PlayerColor
}

export default function SetupScreen() {
  const startGame = useGameStore((s) => s.startGame)
  const [playerCount, setPlayerCount] = useState(2)
  const [configs, setConfigs] = useState<PlayerConfig[]>(
    ALL_COLORS.slice(0, 6).map((color, i) => ({ name: `プレイヤー${i + 1}`, color }))
  )

  function updateName(index: number, name: string) {
    setConfigs((prev) => prev.map((c, i) => (i === index ? { ...c, name } : c)))
  }

  function updateColor(index: number, color: PlayerColor) {
    setConfigs((prev) => prev.map((c, i) => (i === index ? { ...c, color } : c)))
  }

  const takenColors = configs.slice(0, playerCount).map((c) => c.color)

  function handleStart() {
    const valid = configs.slice(0, playerCount).filter((c) => c.name.trim())
    if (valid.length < playerCount) return
    startGame(valid)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg">
        <h2 className="text-3xl font-black text-gray-800 text-center mb-6">🎮 プレイヤー設定</h2>

        <PlayerCountSelector value={playerCount} onChange={setPlayerCount} />

        <div className="space-y-3 mb-8">
          {Array.from({ length: playerCount }).map((_, i) => (
            <PlayerConfigRow
              key={i}
              index={i}
              name={configs[i].name}
              color={configs[i].color}
              takenColors={takenColors}
              onNameChange={(name) => updateName(i, name)}
              onColorChange={(color) => updateColor(i, color)}
            />
          ))}
        </div>

        <Button size="lg" onClick={handleStart} className="w-full text-xl">
          🎲 ゲームスタート！
        </Button>
      </div>
    </div>
  )
}
