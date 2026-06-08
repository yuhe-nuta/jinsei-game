import { type PlayerColor, ALL_COLORS, COLOR_HEX, COLOR_LABEL } from '../../types/player'

interface Props {
  selected: PlayerColor
  takenColors: PlayerColor[]
  onChange: (color: PlayerColor) => void
}

export default function ColorPicker({ selected, takenColors, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {ALL_COLORS.map((color) => {
        const taken = takenColors.includes(color) && selected !== color
        return (
          <button
            key={color}
            onClick={() => onChange(color)}
            disabled={taken}
            title={COLOR_LABEL[color]}
            className={`
              w-6 h-6 rounded-full border-2 transition-all
              ${selected === color ? 'border-gray-800 scale-125' : 'border-transparent'}
              ${taken ? 'opacity-25 cursor-not-allowed' : 'hover:scale-110'}
            `}
            style={{ backgroundColor: COLOR_HEX[color] }}
          />
        )
      })}
    </div>
  )
}
