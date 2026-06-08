import { SQUARES } from '../../data/squares'
import { type Player } from '../../types/player'
import SquareCell from './SquareCell'

interface BoardProps {
  players: Player[]
  currentPlayerPosition: number
}

const COLS = 10

export default function Board({ players, currentPlayerPosition }: BoardProps) {
  const rows: number[][] = []
  for (let r = 0; r < Math.ceil(SQUARES.length / COLS); r++) {
    const start = r * COLS
    const row = SQUARES.slice(start, start + COLS).map((s) => s.id)
    rows.push(r % 2 === 0 ? row : [...row].reverse())
  }

  return (
    <div className="overflow-auto">
      <div className="flex flex-col gap-1 p-2">
        {[...rows].reverse().map((row, ri) => (
          <div key={ri} className="flex gap-1">
            {row.map((sqId) => (
              <SquareCell
                key={sqId}
                square={SQUARES[sqId]}
                players={players}
                isCurrent={sqId === currentPlayerPosition}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
