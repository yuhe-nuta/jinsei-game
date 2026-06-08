import { type Player, COLOR_HEX } from '../../types/player'

interface Props {
  player: Player
}

export default function PlayerToken({ player }: Props) {
  return (
    <div
      className="w-4 h-4 rounded-full border-2 border-white shadow text-[8px] flex items-center justify-center font-black text-white"
      style={{ backgroundColor: COLOR_HEX[player.color] }}
      title={player.name}
    >
      {player.name[0]}
    </div>
  )
}
