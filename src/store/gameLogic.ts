import type { Player } from '../types/player'
import { INITIAL_MONEY, DEFAULT_SALARY, CAREERS, careerFromRoll } from '../types/player'
import type { EffectResult } from '../types/game'
import { SQUARES, BOARD_SIZE } from '../data/squares'
import type { SquareType } from '../types/board'

export { BOARD_SIZE }

// 通り過ぎても確定で止まるマスの種類
const MANDATORY_STOP_TYPES: SquareType[] = ['career_roulette', 'career_rankup']

// ルーレット結果を元に、強制停止マスを考慮した最終位置を返す
export function calcNewPosition(currentPosition: number, roll: number): number {
  const target = Math.min(currentPosition + roll, BOARD_SIZE - 1)
  for (let i = currentPosition + 1; i <= target; i++) {
    if (MANDATORY_STOP_TYPES.includes(SQUARES[i]?.type)) return i
  }
  return target
}

// 通過した給料日マスの給料合計を返す（着地マスは含まない）
export function calcTransitSalary(
  salary: number,
  fromPosition: number,
  toPosition: number,
): { total: number; count: number } {
  if (salary === 0) return { total: 0, count: 0 }
  let count = 0
  for (let i = fromPosition + 1; i < toPosition; i++) {
    if (SQUARES[i]?.type === 'salary') count++
  }
  return { total: salary * count, count }
}

// ── 職業専用イベント ────────────────────────────────────────────

type CareerEventTable = Record<string, { label: string; effect: (roll?: number) => EffectResult }>

const CAREER_EVENTS: Record<number, CareerEventTable> = {
  // index 56 (Doc 57)
  56: {
    salaryman:    { label: '部下が活躍',       effect: () => ({ message: '部下が活躍！ +50,000円',       moneyDelta:  50_000 }) },
    architect:    { label: '設計コンペ優勝',   effect: () => ({ message: '設計コンペ優勝！ +100,000円',  moneyDelta: 100_000 }) },
    lawyer:       { label: '大型案件勝訴',     effect: () => ({ message: '大型案件勝訴！ +120,000円',    moneyDelta: 120_000 }) },
    doctor:       { label: '難手術成功',       effect: () => ({ message: '難手術成功！ +150,000円',      moneyDelta: 150_000 }) },
    musician:     { label: '曲が大ヒット',     effect: () => ({ message: '曲が大ヒット！ +300,000円',    moneyDelta: 300_000 }) },
    athlete:      { label: 'MVP獲得',         effect: () => ({ message: 'MVP獲得！ +250,000円',         moneyDelta: 250_000 }) },
    entrepreneur: { label: '資金調達成功',     effect: () => ({ message: '資金調達成功！ +250,000円',    moneyDelta: 250_000 }) },
    chef:         { label: 'テレビで紹介',     effect: () => ({ message: 'テレビで紹介！ +150,000円',    moneyDelta: 150_000 }) },
  },
  // index 67 (Doc 68)
  67: {
    salaryman:    { label: '社内表彰',         effect: () => ({ message: '社内表彰！ +50,000円',         moneyDelta:  50_000 }) },
    architect:    { label: '海外案件',         effect: () => ({ message: '海外案件受注！ +120,000円',    moneyDelta: 120_000 }) },
    lawyer:       { label: '企業顧問契約',     effect: () => ({ message: '企業顧問契約！ +100,000円',    moneyDelta: 100_000 }) },
    doctor:       { label: '研究成果評価',     effect: () => ({ message: '研究成果評価！ +120,000円',    moneyDelta: 120_000 }) },
    musician:     { label: 'スランプ',         effect: () => ({ message: 'スランプ… -100,000円',        moneyDelta: -100_000 }) },
    athlete:      { label: '大ケガ',           effect: () => ({ message: '大ケガ… -120,000円',          moneyDelta: -120_000 }) },
    entrepreneur: { label: '会社炎上',         effect: () => ({ message: '会社炎上… -150,000円',        moneyDelta: -150_000 }) },
    chef:         { label: '食中毒騒動',       effect: () => ({ message: '食中毒騒動… -120,000円',      moneyDelta: -120_000 }) },
  },
  // index 76 (Doc 77)
  76: {
    salaryman:    { label: '役員賞与',         effect: () => ({ message: '役員賞与！ +100,000円',        moneyDelta: 100_000 }) },
    architect:    { label: '世界デザイン賞',   effect: () => ({ message: '世界デザイン賞！ +150,000円',  moneyDelta: 150_000 }) },
    lawyer:       { label: '有名人案件',       effect: () => ({ message: '有名人案件勝訴！ +180,000円',  moneyDelta: 180_000 }) },
    doctor:       { label: '名医表彰',         effect: () => ({ message: '名医表彰！ +200,000円',        moneyDelta: 200_000 }) },
    musician:     { label: '全国ツアー成功',   effect: () => ({ message: '全国ツアー大成功！ +350,000円', moneyDelta: 350_000 }) },
    athlete:      { label: '世界大会優勝',     effect: () => ({ message: '世界大会優勝！ +400,000円',    moneyDelta: 400_000 }) },
    entrepreneur: { label: '事業売却成功',     effect: () => ({ message: '事業売却成功！ +500,000円',    moneyDelta: 500_000 }) },
    chef: {
      label: '新店舗オープン',
      effect: (roll = Math.floor(Math.random() * 10) + 1) => {
        if (roll <= 3)  return { message: `新店舗オープン（出目${roll}）… -100,000円`, moneyDelta: -100_000 }
        if (roll <= 8)  return { message: `新店舗オープン（出目${roll}）！ +150,000円`, moneyDelta: 150_000 }
        return              { message: `新店舗オープン大成功（出目${roll}）！ +400,000円`, moneyDelta: 400_000 }
      },
    },
  },
  // index 86 (Doc 87)
  86: {
    salaryman:    { label: '株主総会成功',     effect: () => ({ message: '株主総会成功！ +100,000円',    moneyDelta: 100_000 }) },
    architect:    { label: '功労賞',           effect: () => ({ message: '功労賞受賞！ +120,000円',      moneyDelta: 120_000 }) },
    lawyer:       { label: '法律書出版',       effect: () => ({ message: '法律書がベストセラー！ +150,000円', moneyDelta: 150_000 }) },
    doctor:       { label: '医学賞受賞',       effect: () => ({ message: '医学賞受賞！ +180,000円',      moneyDelta: 180_000 }) },
    musician:     { label: '国民的ヒット曲',   effect: () => ({ message: '国民的ヒット曲！ +500,000円',  moneyDelta: 500_000 }) },
    athlete:      { label: 'レジェンド認定',   effect: () => ({ message: 'レジェンド認定！ +600,000円',  moneyDelta: 600_000 }) },
    entrepreneur: { label: '上場成功',         effect: () => ({ message: '上場成功！ +1,000,000円',      moneyDelta: 1_000_000 }) },
    chef: {
      label: '全国チェーン展開',
      effect: (roll = Math.floor(Math.random() * 10) + 1) => {
        if (roll <= 5)  return { message: `全国チェーン展開（出目${roll}）… 0円`, moneyDelta: 0 }
        if (roll <= 8)  return { message: `全国チェーン展開（出目${roll}）！ +300,000円`, moneyDelta: 300_000 }
        return              { message: `全国チェーン展開大成功（出目${roll}）！ +800,000円`, moneyDelta: 800_000 }
      },
    },
  },
}

// ── メインエフェクト関数 ────────────────────────────────────────

export function applySquareEffect(player: Player, position: number): EffectResult {
  const square = SQUARES[position]
  if (!square) return { message: '' }

  switch (square.type) {
    case 'start':
      return { message: 'ゲームスタート！' }

    case 'goal':
      return { message: 'ゴール！お疲れさまでした！' }

    case 'salary':
      if (player.salary === 0) return { message: '給料日ですが、まだ職業が未定です' }
      return { message: `給料日！${player.salary.toLocaleString()}円もらいました`, moneyDelta: player.salary }

    case 'pay': {
      const amount = Math.abs(square.moneyAmount ?? 0)
      return { message: `${square.label}：${amount.toLocaleString()}円支払いました`, moneyDelta: -(amount) }
    }

    case 'receive': {
      const amount = square.moneyAmount ?? 0
      return { message: `${square.label}：${amount.toLocaleString()}円もらいました！`, moneyDelta: amount }
    }

    case 'insurance': {
      const amount = Math.abs(square.moneyAmount ?? 0)
      return {
        message: `火災保険に加入しました！保険料 -${amount.toLocaleString()}円。大災害マスで有利になります`,
        moneyDelta: -(amount),
        setInsurance: true,
      }
    }

    case 'career_roulette':
      return { message: '', showCareerTable: true }

    case 'career_rankup': {
      if (player.career === 'none') return { message: '職業が未定のためランクアップできません' }
      if (player.isRankedUp) return { message: 'すでにランクアップ済みです' }
      const career = CAREERS[player.career]
      if (career.category === 'stable') {
        const newSalary = player.salary * 2
        return {
          message: `職業ランクアップ！「${career.rankedUpTitle}」に昇格！給料が ${player.salary.toLocaleString()}円 → ${newSalary.toLocaleString()}円に！`,
          salarySet: newSalary,
          setRankedUp: true,
        }
      } else {
        const roll = Math.floor(Math.random() * 10) + 1
        const multiplier = 1 + roll * 0.3
        const newSalary = Math.floor(career.salary * multiplier)
        return {
          message: `職業ランクアップ！（出目${roll}・×${multiplier.toFixed(1)}）「${career.rankedUpTitle}」に！給料が ${newSalary.toLocaleString()}円に！`,
          salarySet: newSalary,
          setRankedUp: true,
        }
      }
    }

    case 'bonus': {
      if (player.career === 'none') return { message: 'ボーナスマス！（職業未定のため効果なし）' }
      const career = CAREERS[player.career]
      if (career.category === 'stable') {
        const bonus = player.salary * 3
        return { message: `ボーナスマス！${career.name}の安定ボーナス 給料×3 = ${bonus.toLocaleString()}円`, moneyDelta: bonus }
      } else {
        const roll = Math.floor(Math.random() * 10) + 1
        if (roll <= 5) return { message: `ボーナスマス！（出目${roll}）… 今回はボーナスなし`, moneyDelta: 0 }
        if (roll <= 8) {
          const bonus = player.salary * 2
          return { message: `ボーナスマス！（出目${roll}）給料×2 = ${bonus.toLocaleString()}円`, moneyDelta: bonus }
        }
        const bonus = player.salary * 10
        return { message: `ボーナスマス！大当たり！（出目${roll}）給料×10 = ${bonus.toLocaleString()}円！！`, moneyDelta: bonus }
      }
    }

    case 'career_event': {
      if (player.career === 'none') return { message: '職業専用イベント（職業未定のため効果なし）' }
      const table = CAREER_EVENTS[position]
      if (!table) return { message: '' }
      const event = table[player.career]
      if (!event) return { message: '' }
      return { message: `【職業専用】${event.label}`, ...event.effect() }
    }

    case 'disaster': {
      if (player.hasInsurance) {
        return { message: '大災害発生！🔥 火災保険に加入済みのため -30,000円で済みました', moneyDelta: -30_000 }
      }
      return { message: '大災害発生！🔥 火災保険未加入のため資産が半分になりました…', moneyMultiplier: 0.5 }
    }

    case 'fraud': {
      if (player.money > 100_000) {
        return { message: '投資詐欺に遭いました！⚠️ 資産が 100,000円 になります', moneySetTo: 100_000 }
      }
      return { message: '投資詐欺に遭いましたが、資産が少なかったため影響ありませんでした' }
    }

    case 'big_failure': {
      const roll = Math.floor(Math.random() * 10) + 1
      if (roll <= 5) return { message: `人生最大の失敗…（出目${roll}）資産が半分になりました`, moneyMultiplier: 0.5 }
      if (roll <= 8) return { message: `人生最大の失敗（出目${roll}）… -50,000円`, moneyDelta: -50_000 }
      return { message: `人生最大の失敗…と思ったら回避！（出目${roll}）セーフ！` }
    }

    case 'marriage':
      if (player.isMarried) return { message: 'すでに結婚済みです' }
      return { message: '結婚しました！💒 おめでとうございます！', setMarried: true }

    case 'baby':
      return { message: `赤ちゃんが生まれました！👶 子供が増えました`, childrenDelta: 1 }

    case 'stop':
      return { message: '1回休みです…' }

    case 'blank':
    default:
      return { message: square.description || '' }
  }
}

// ── ターン進行ヘルパー ──────────────────────────────────────────

export function advanceTurn(players: Player[], currentPlayerIndex: number): number {
  let next = (currentPlayerIndex + 1) % players.length
  let safety = 0
  while (players[next].isFinished && safety < players.length) {
    next = (next + 1) % players.length
    safety++
  }
  return next
}

