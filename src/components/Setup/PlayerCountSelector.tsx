const COUNTS = [2, 3, 4, 5, 6]

interface Props {
  value: number
  onChange: (n: number) => void
}

export default function PlayerCountSelector({ value, onChange }: Props) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-bold text-gray-600 mb-2">プレイヤー人数</label>
      <div className="flex gap-2">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              flex-1 py-2 rounded-lg font-bold transition-all
              ${value === n ? 'bg-indigo-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
            `}
          >
            {n}人
          </button>
        ))}
      </div>
    </div>
  )
}
