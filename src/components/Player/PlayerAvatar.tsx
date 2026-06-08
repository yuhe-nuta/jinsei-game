import { type Player, COLOR_HEX } from '../../types/player'

interface Props {
  player: Player
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = {
  sm: 'w-6 h-6 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
}

export default function PlayerAvatar({ player, size = 'md' }: Props) {
  return (
    <div
      className={`${SIZES[size]} rounded-full flex items-center justify-center text-white font-black shadow flex-shrink-0`}
      style={{ backgroundColor: COLOR_HEX[player.color] }}
    >
      {player.name[0]}
    </div>
  )
}
