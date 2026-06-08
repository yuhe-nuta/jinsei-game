import { useRef, useState } from 'react'
import { CAREERS, careerFromRoll } from '../../types/player'

interface Props {
  transitNote?: string
  onConfirm: (roll: number) => void
}

type Phase = 'table' | 'spinning' | 'result'

const ROLLS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function CareerRouletteModal({ transitNote, onConfirm }: Props) {
  const [phase, setPhase] = useState<Phase>('table')
  const [display, setDisplay] = useState(1)
  const [result, setResult] = useState<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  function handleSpin() {
    const roll = Math.floor(Math.random() * 10) + 1
    setPhase('spinning')
    let count = 0
    intervalRef.current = setInterval(() => {
      setDisplay(Math.floor(Math.random() * 10) + 1)
      count++
      if (count > 18) {
        clearInterval(intervalRef.current!)
        setDisplay(roll)
        setResult(roll)
        setPhase('result')
      }
    }, 80)
  }

  const resultCareer = result !== null ? CAREERS[careerFromRoll(result)] : null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4">
        <h3 className="text-2xl font-black text-center text-blue-700 mb-1">💼 職業ルーレット</h3>
        {transitNote && (
          <p className="text-center text-amber-600 font-bold text-sm bg-amber-50 rounded-lg px-3 py-1 mb-1">
            {transitNote}
          </p>
        )}
        <p className="text-center text-gray-500 text-sm mb-4">
          {phase === 'table' && 'ルーレットを回して職業を決めよう！'}
          {phase === 'spinning' && '回転中…'}
          {phase === 'result' && `出目 ${result}！`}
        </p>

        {/* ルーレット表示 */}
        <div className="flex justify-center mb-5">
          <div className={`
            w-20 h-20 rounded-full flex items-center justify-center text-4xl font-black
            shadow-inner border-8 transition-all
            ${phase === 'spinning' ? 'bg-yellow-300 border-yellow-500 animate-pulse' :
              phase === 'result'   ? 'bg-indigo-100 border-indigo-400' :
                                    'bg-gray-100 border-gray-300'}
          `}>
            {phase === 'table' ? '?' : display}
          </div>
        </div>

        {/* 出目→職業 一覧表 */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {ROLLS.map((roll) => {
            const career = CAREERS[careerFromRoll(roll)]
            const isResult = result === roll
            return (
              <div
                key={roll}
                className={`
                  flex items-center gap-2 p-2 rounded-lg border transition-all
                  ${isResult
                    ? 'bg-indigo-100 border-indigo-400 scale-105 shadow-sm'
                    : career.category === 'stable'
                      ? 'bg-blue-50 border-blue-100'
                      : 'bg-orange-50 border-orange-100'}
                `}
              >
                <span className={`
                  w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0
                  ${isResult ? 'bg-indigo-500' :
                    career.category === 'stable' ? 'bg-blue-400' : 'bg-orange-400'}
                `}>
                  {roll}
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-gray-800 text-sm leading-tight">{career.name}</div>
                  <div className="text-xs text-gray-500">{career.salary.toLocaleString()}円/回</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 凡例 */}
        <div className="flex gap-4 justify-center text-xs text-gray-400 mb-5">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-blue-400 inline-block" />安定職
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-orange-400 inline-block" />ハイリスク職
          </span>
        </div>

        {/* アクションボタン */}
        {phase === 'table' && (
          <button
            onClick={handleSpin}
            className="w-full bg-gradient-to-b from-blue-500 to-blue-700 text-white font-black text-lg py-3 rounded-xl shadow-lg active:scale-95 transition-all border-b-4 border-blue-900"
          >
            🎲 ルーレットを回す！
          </button>
        )}
        {phase === 'spinning' && (
          <div className="text-center text-gray-400 py-3 animate-pulse font-bold">回転中…</div>
        )}
        {phase === 'result' && resultCareer && (
          <div className="text-center">
            <p className="text-base font-bold text-indigo-700 mb-3">
              「{resultCareer.name}」として人生スタート！
            </p>
            <button
              onClick={() => onConfirm(result!)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              OK
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
