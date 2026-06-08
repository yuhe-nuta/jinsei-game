import type { Square } from '../../types/board'

interface Props {
  square: Square
}

export default function SquareInfo({ square }: Props) {
  return (
    <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
      <p className="text-xs text-gray-500 mb-1">止まったマス</p>
      <p className="font-bold text-gray-800 text-sm">{square.label}</p>
      {square.description && (
        <p className="text-xs text-gray-500 mt-1">{square.description}</p>
      )}
    </div>
  )
}
