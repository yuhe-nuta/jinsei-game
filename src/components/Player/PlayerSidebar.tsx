import { type Player } from '../../types/player'
import PlayerStatus from './PlayerStatus'

interface Props {
  players: Player[]
  currentPlayerIndex: number
}

export default function PlayerSidebar({ players, currentPlayerIndex }: Props) {
  return (
    <aside className="w-52 flex-shrink-0 bg-white/80 border-r border-amber-200 p-3 space-y-2 overflow-y-auto">
      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Players</div>
      {players.map((p, i) => (
        <PlayerStatus key={p.id} player={p} isActive={i === currentPlayerIndex} />
      ))}
    </aside>
  )
}
