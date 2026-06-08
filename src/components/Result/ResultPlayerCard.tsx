import { type Player, COLOR_HEX } from '../../types/player'

const RANK_EMOJI = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣']

interface Props {
  player: Player
  rank: number
  total: number
  lifeValue: number
}

export default function ResultPlayerCard({ player, rank, total, lifeValue }: Props) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl"
      style={{
        backgroundColor: `${COLOR_HEX[player.color]}22`,
        border: `2px solid ${COLOR_HEX[player.color]}`,
      }}
    >
      <span className="text-2xl">{RANK_EMOJI[rank]}</span>
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black shadow flex-shrink-0"
        style={{ backgroundColor: COLOR_HEX[player.color] }}
      >
        {player.name[0]}
      </div>
      <div className="flex-1">
        <div className="font-bold text-gray-800">{player.name}</div>
        <div className="text-xs text-gray-500">
          所持金 {player.money.toLocaleString()}円 ＋ 人生カード {lifeValue.toLocaleString()}円
        </div>
      </div>
      <div className="font-black text-gray-800 text-right">
        <div className="text-sm text-gray-500">合計</div>
        <div className="text-base">{total.toLocaleString()}円</div>
      </div>
    </div>
  )
}
