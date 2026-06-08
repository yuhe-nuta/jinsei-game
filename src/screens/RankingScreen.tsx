import { useEffect, useState } from 'react'
import { fetchRankings } from '../lib/rankingService'
import type { RankingEntry } from '../types/ranking'
import RankingEntryCard from '../components/Ranking/RankingEntryCard'

interface Props {
  onClose: () => void
}

export default function RankingScreen({ onClose }: Props) {
  const [rankings, setRankings] = useState<RankingEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRankings()
      .then(setRankings)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-black text-gray-800">🏆 ランキング</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl font-bold">×</button>
        </div>

        <div className="overflow-y-auto flex-1 p-4 space-y-3">
          {loading && <p className="text-center text-gray-400 py-8">読み込み中…</p>}
          {!loading && rankings.length === 0 && (
            <p className="text-center text-gray-400 py-8">まだ記録がありません</p>
          )}
          {rankings.map((entry) => (
            <RankingEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </div>
  )
}
