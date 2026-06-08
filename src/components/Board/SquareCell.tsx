import { type Square, SQUARE_COLORS, SQUARE_ICONS } from '../../types/board'
import { type Player } from '../../types/player'
import PlayerToken from './PlayerToken'

interface Props {
  square: Square
  players: Player[]
  isCurrent: boolean
}

export default function SquareCell({ square, players, isCurrent }: Props) {
  const colorClass = SQUARE_COLORS[square.type]
  const icon = SQUARE_ICONS[square.type]
  const playersHere = players.filter((p) => p.position === square.id)

  return (
    <div
      className={`
        relative w-16 h-16 rounded-lg flex flex-col items-center justify-center
        text-center p-1 shadow-sm border-2 transition-all
        ${colorClass}
        ${isCurrent ? 'ring-4 ring-white ring-offset-2 scale-105 z-10 shadow-lg' : 'border-transparent'}
      `}
      title={square.description}
    >
      {icon && <span className="text-base leading-none">{icon}</span>}
      <span className="text-[9px] font-bold leading-tight mt-0.5 w-full truncate px-0.5">
        {square.label}
      </span>
      <span className="text-[8px] opacity-70 absolute top-0.5 left-1">
        {square.id}
      </span>

      {playersHere.length > 0 && (
        <div className="absolute -bottom-1 -right-1 flex gap-0.5">
          {playersHere.map((p) => (
            <PlayerToken key={p.id} player={p} />
          ))}
        </div>
      )}
    </div>
  )
}
