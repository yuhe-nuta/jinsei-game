import { type Player, COLOR_HEX, CAREERS } from '../../types/player'
import { SQUARES } from '../../data/squares'
import PlayerAvatar from './PlayerAvatar'

interface Props {
  player: Player
  isActive: boolean
}

export default function PlayerStatus({ player, isActive }: Props) {
  const square = SQUARES[player.position]

  return (
    <div
      className={`rounded-xl p-3 shadow transition-all ${isActive ? 'ring-4 shadow-lg scale-105' : 'opacity-70'}`}
      style={{
        backgroundColor: `${COLOR_HEX[player.color]}22`,
        border: `2px solid ${COLOR_HEX[player.color]}`,
      }}
    >
      {/* 名前行 */}
      <div className="flex items-center gap-2 mb-2">
        <PlayerAvatar player={player} size="md" />
        <div>
          <div className="font-bold text-gray-800 text-sm">{player.name}</div>
          {player.isFinished && (
            <div className="text-xs text-green-600 font-bold">🏆 {player.finishOrder}着</div>
          )}
        </div>
        {isActive && !player.isFinished && (
          <span className="ml-auto text-xs bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full font-bold">
            手番
          </span>
        )}
      </div>

      {/* ステータス */}
      <div className="space-y-1 text-xs text-gray-700">
        <div className="flex justify-between">
          <span>💰 所持金</span>
          <span className="font-bold">{player.money.toLocaleString()}円</span>
        </div>
        {player.career !== 'none' && (
          <div className="flex justify-between">
            <span>💼 職業</span>
            <span className="font-semibold">
              {CAREERS[player.career].name}
              {player.isRankedUp ? `→${CAREERS[player.career].rankedUpTitle}` : ''}
            </span>
          </div>
        )}
        <div className="flex justify-between">
          <span>💴 給料</span>
          <span>{player.salary > 0 ? `${player.salary.toLocaleString()}円` : '未定'}</span>
        </div>
        <div className="flex justify-between">
          <span>📍 現在地</span>
          <span>{square?.label} (#{player.position})</span>
        </div>

        {/* バッジ行 */}
        <div className="flex gap-2 flex-wrap pt-0.5">
          {player.isMarried && <span className="text-pink-600">💒 既婚</span>}
          {player.children > 0 && <span className="text-rose-500">👶 {player.children}人</span>}
          {player.hasInsurance && <span className="text-teal-600">🛡️ 保険</span>}
          {player.lifeCardCount > 0 && <span className="text-purple-600">⭐×{player.lifeCardCount}</span>}
        </div>
      </div>
    </div>
  )
}
