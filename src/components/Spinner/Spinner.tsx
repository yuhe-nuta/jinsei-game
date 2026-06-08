import { useEffect, useRef, useState } from 'react'

interface SpinnerProps {
  onSpin: () => void
  onSpinEnd?: () => void
  result: number | null
  disabled: boolean
}

export default function Spinner({ onSpin, onSpinEnd, result, disabled }: SpinnerProps) {
  const [display, setDisplay] = useState<number>(1)
  const [spinning, setSpinning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (result !== null && !spinning) {
      setDisplay(result)
    }
  }, [result, spinning])

  function handleSpin() {
    if (disabled || spinning) return
    setSpinning(true)
    onSpin()

    let count = 0
    intervalRef.current = setInterval(() => {
      setDisplay(Math.floor(Math.random() * 10) + 1)
      count++
      if (count > 18) {
        clearInterval(intervalRef.current!)
        setSpinning(false)
        onSpinEnd?.()
      }
    }, 80)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`
          w-28 h-28 rounded-full flex items-center justify-center
          text-5xl font-black shadow-inner border-8
          transition-all duration-300
          ${spinning
            ? 'bg-yellow-300 border-yellow-500 animate-pulse'
            : result !== null
              ? 'bg-indigo-100 border-indigo-400'
              : 'bg-gray-100 border-gray-300'
          }
        `}
      >
        {spinning ? display : result !== null ? result : '?'}
      </div>

      <button
        onClick={handleSpin}
        disabled={disabled || spinning}
        className="
          bg-gradient-to-b from-red-400 to-red-600 hover:from-red-500 hover:to-red-700
          text-white font-black text-xl px-8 py-3 rounded-full shadow-lg
          transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
          border-b-4 border-red-800
        "
      >
        {spinning ? '回転中…' : 'ルーレット！'}
      </button>
    </div>
  )
}
