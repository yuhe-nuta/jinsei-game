import type { RankingEntry } from '../../types/ranking'
import { COLOR_HEX } from '../../types/player'

interface Props {
  entry: RankingEntry
}

export default function RankingEntryCard({ entry }: Props) {
  return (
    <div className="border border-gray-100 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-gray-700">🥇 {entry.winner}</span>
        <span className="text-xs text-gray-400">
          {new Date(entry.playedAt).toLocaleDateString('ja-JP')}
        </span>
      </div>
      <div className="space-y-1">
        {entry.players.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-sm">
            <div
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: COLOR_HEX[p.color] }}
            />
            <span className="text-gray-600 w-4">{p.rank}</span>
            <span className="text-gray-800 flex-1">{p.name}</span>
            <span className="text-gray-500">{p.total.toLocaleString()}円</span>
          </div>
        ))}
      </div>
    </div>
  )
}
