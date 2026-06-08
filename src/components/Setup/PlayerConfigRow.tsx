import { type PlayerColor, COLOR_HEX } from '../../types/player'
import ColorPicker from './ColorPicker'

interface Props {
  index: number
  name: string
  color: PlayerColor
  takenColors: PlayerColor[]
  onNameChange: (name: string) => void
  onColorChange: (color: PlayerColor) => void
}

export default function PlayerConfigRow({ index, name, color, takenColors, onNameChange, onColorChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 border-2 border-white shadow"
        style={{ backgroundColor: COLOR_HEX[color] }}
      />
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        maxLength={10}
        className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none focus:border-indigo-400"
        placeholder={`プレイヤー${index + 1}`}
      />
      <ColorPicker selected={color} takenColors={takenColors} onChange={onColorChange} />
    </div>
  )
}
