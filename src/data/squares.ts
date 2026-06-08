import type { Square } from '../types/board'

// ドキュメントのマス番号 N → コードindex N-1
export const SQUARES: Square[] = [
  // ── Row 0 (index 0–9 / Doc 1–10) ────────────────────────────
  { id: 0,  type: 'start',          label: 'スタート',           description: 'ゲーム開始！' },
  { id: 1,  type: 'receive',        label: 'お年玉',             description: 'お年玉 +5,000円',         moneyAmount:  5_000 },
  { id: 2,  type: 'receive',        label: 'アルバイト',         description: 'アルバイト代 +10,000円',  moneyAmount: 10_000 },
  { id: 3,  type: 'career_roulette',label: '職業ルーレット',     description: 'ルーレットで職業を決定！' },
  { id: 4,  type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 5,  type: 'pay',            label: '趣味を始める',       description: '趣味の費用 -5,000円',     moneyAmount: -5_000 },
  { id: 6,  type: 'receive',        label: '資格取得',           description: '資格手当 +10,000円',      moneyAmount: 10_000 },
  { id: 7,  type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 8,  type: 'pay',            label: 'スマホ故障',         description: '修理代 -10,000円',        moneyAmount: -10_000 },
  { id: 9,  type: 'receive',        label: 'SNSでバズる',        description: 'フォロワー急増 +15,000円', moneyAmount: 15_000 },

  // ── Row 1 (index 10–19 / Doc 11–20) ─────────────────────────
  { id: 10, type: 'receive',        label: '副業開始',           description: '副業収入 +10,000円',      moneyAmount: 10_000 },
  { id: 11, type: 'receive',        label: '投資成功',           description: '投資利益 +20,000円',      moneyAmount: 20_000 },
  { id: 12, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 13, type: 'blank',          label: '恋人ができる',       description: '素敵な出会いがありました！' },
  { id: 14, type: 'bonus',          label: 'ボーナスマス',       description: '職業ボーナス！' },
  { id: 15, type: 'pay',            label: '医療保険加入',       description: '保険料 -5,000円',         moneyAmount: -5_000 },
  { id: 16, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 17, type: 'pay',            label: '飲み会',             description: '飲み会費用 -8,000円',     moneyAmount: -8_000 },
  { id: 18, type: 'receive',        label: '健康診断',           description: '健康ボーナス +5,000円',   moneyAmount:  5_000 },
  { id: 19, type: 'receive',        label: '昇給',               description: '昇給ボーナス +20,000円',  moneyAmount: 20_000 },

  // ── Row 2 (index 20–29 / Doc 21–30) ─────────────────────────
  { id: 20, type: 'pay',            label: '車購入',             description: '頭金 -30,000円',          moneyAmount: -30_000 },
  { id: 21, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 22, type: 'receive',        label: '株価上昇',           description: '株利益 +20,000円',        moneyAmount: 20_000 },
  { id: 23, type: 'pay',            label: '引越し',             description: '引越し費用 -15,000円',    moneyAmount: -15_000 },
  { id: 24, type: 'marriage',       label: '結婚',               description: '結婚しました！' },
  { id: 25, type: 'receive',        label: 'ご祝儀',             description: 'ご祝儀 +50,000円',        moneyAmount: 50_000 },
  { id: 26, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 27, type: 'pay',            label: 'ハネムーン',         description: '旅行費用 -20,000円',      moneyAmount: -20_000 },
  { id: 28, type: 'receive',        label: '臨時収入',           description: '臨時収入 +15,000円',      moneyAmount: 15_000 },
  { id: 29, type: 'receive',        label: '宝くじ',             description: '宝くじ当選 +50,000円',    moneyAmount: 50_000 },

  // ── Row 3 (index 30–39 / Doc 31–40) ─────────────────────────
  { id: 30, type: 'baby',           label: '第一子誕生',         description: '赤ちゃんが生まれました！' },
  { id: 31, type: 'pay',            label: '出産費用',           description: '出産費用 -20,000円',      moneyAmount: -20_000 },
  { id: 32, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 33, type: 'pay',            label: '家族旅行',           description: '旅行費用 -15,000円',      moneyAmount: -15_000 },
  { id: 34, type: 'bonus',          label: 'ボーナスマス',       description: '職業ボーナス！' },
  { id: 35, type: 'pay',            label: '学資保険加入',       description: '保険料 -10,000円',        moneyAmount: -10_000 },
  { id: 36, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 37, type: 'pay',            label: 'マイホーム購入',     description: '頭金 -100,000円',         moneyAmount: -100_000 },
  { id: 38, type: 'insurance',      label: '火災保険加入',       description: '保険料 -10,000円（災害時に有利）', moneyAmount: -10_000 },
  { id: 39, type: 'receive',        label: '親から援助',         description: '援助金 +30,000円',        moneyAmount: 30_000 },

  // ── Row 4 (index 40–49 / Doc 41–50) ─────────────────────────
  { id: 40, type: 'baby',           label: '第二子誕生',         description: '二人目が生まれました！' },
  { id: 41, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 42, type: 'pay',            label: '子供入学',           description: '入学費用 -20,000円',      moneyAmount: -20_000 },
  { id: 43, type: 'receive',        label: '投資成功',           description: '投資利益 +40,000円',      moneyAmount: 40_000 },
  { id: 44, type: 'disaster',       label: '大災害発生',         description: '火災保険の有無で結果が変わる！' },
  { id: 45, type: 'receive',        label: '保険適用',           description: '保険金 +15,000円',        moneyAmount: 15_000 },
  { id: 46, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 47, type: 'receive',        label: '大型案件成功',       description: '+50,000円',               moneyAmount: 50_000 },
  { id: 48, type: 'blank',          label: '人生の転機',         description: '大きな転機が訪れました…' },
  { id: 49, type: 'career_rankup',  label: '職業ランクアップ',   description: '職業が昇格します！' },

  // ── Row 5 (index 50–59 / Doc 51–60) ─────────────────────────
  { id: 50, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 51, type: 'pay',            label: '車買い替え',         description: '買い替え費用 -50,000円',  moneyAmount: -50_000 },
  { id: 52, type: 'pay',            label: '趣味開始',           description: '趣味の費用 -15,000円',    moneyAmount: -15_000 },
  { id: 53, type: 'receive',        label: '趣味が収益化',       description: '収益 +30,000円',          moneyAmount: 30_000 },
  { id: 54, type: 'pay',            label: '子供の習い事',       description: '習い事費用 -20,000円',    moneyAmount: -20_000 },
  { id: 55, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 56, type: 'career_event',   label: '職業専用①',         description: '職業ごとのイベント発生！' },
  { id: 57, type: 'receive',        label: '臨時収入',           description: '臨時収入 +25,000円',      moneyAmount: 25_000 },
  { id: 58, type: 'pay',            label: '家族サービス',       description: '出費 -15,000円',          moneyAmount: -15_000 },
  { id: 59, type: 'pay',            label: '海外旅行',           description: '旅行費用 -40,000円',      moneyAmount: -40_000 },

  // ── Row 6 (index 60–69 / Doc 61–70) ─────────────────────────
  { id: 60, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 61, type: 'pay',            label: '親孝行',             description: '親へのプレゼント -20,000円', moneyAmount: -20_000 },
  { id: 62, type: 'receive',        label: '不動産投資',         description: '収益 +50,000円',          moneyAmount: 50_000 },
  { id: 63, type: 'pay',            label: '人間ドック',         description: '検査費用 -10,000円',      moneyAmount: -10_000 },
  { id: 64, type: 'bonus',          label: 'ボーナスマス',       description: '職業ボーナス！' },
  { id: 65, type: 'pay',            label: 'リフォーム',         description: 'リフォーム費用 -40,000円', moneyAmount: -40_000 },
  { id: 66, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 67, type: 'career_event',   label: '職業専用②',         description: '職業ごとのイベント発生！' },
  { id: 68, type: 'pay',            label: '子供進学',           description: '進学費用 -50,000円',      moneyAmount: -50_000 },
  { id: 69, type: 'receive',        label: '遺産相続',           description: '遺産 +80,000円',          moneyAmount: 80_000 },

  // ── Row 7 (index 70–79 / Doc 71–80) ─────────────────────────
  { id: 70, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 71, type: 'pay',            label: '家族旅行',           description: '旅行費用 -30,000円',      moneyAmount: -30_000 },
  { id: 72, type: 'receive',        label: '投資成功',           description: '投資利益 +60,000円',      moneyAmount: 60_000 },
  { id: 73, type: 'fraud',          label: '投資詐欺',           description: '詐欺被害！資産が100,000円に…' },
  { id: 74, type: 'receive',        label: '子供独立',           description: '援助返し +20,000円',      moneyAmount: 20_000 },
  { id: 75, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 76, type: 'career_event',   label: '職業専用③',         description: '職業ごとのイベント発生！' },
  { id: 77, type: 'receive',        label: '趣味仲間',           description: '趣味仲間が増える +10,000円', moneyAmount: 10_000 },
  { id: 78, type: 'receive',        label: '地域活動',           description: '感謝のお礼 +10,000円',    moneyAmount: 10_000 },
  { id: 79, type: 'receive',        label: '資産運用成功',       description: '運用益 +100,000円',       moneyAmount: 100_000 },

  // ── Row 8 (index 80–89 / Doc 81–90) ─────────────────────────
  { id: 80, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 81, type: 'pay',            label: '孫誕生',             description: 'お祝い出費 -10,000円',    moneyAmount: -10_000 },
  { id: 82, type: 'pay',            label: '孫へお小遣い',       description: 'お小遣い -5,000円',       moneyAmount: -5_000 },
  { id: 83, type: 'pay',            label: '温泉旅行',           description: '旅行費用 -20,000円',      moneyAmount: -20_000 },
  { id: 84, type: 'pay',            label: '退職準備',           description: '準備費用 -10,000円',      moneyAmount: -10_000 },
  { id: 85, type: 'salary',         label: '給料日',             description: '給料をもらう！' },
  { id: 86, type: 'career_event',   label: '職業専用④',         description: '職業ごとのイベント発生！' },
  { id: 87, type: 'big_failure',    label: '人生最大の失敗',     description: 'ルーレットで運命が決まる…' },
  { id: 88, type: 'receive',        label: 'テレビ出演',         description: '出演料 +100,000円',       moneyAmount: 100_000 },
  { id: 89, type: 'bonus',          label: 'ボーナスマス',       description: '職業ボーナス！' },

  // ── Row 9 (index 90–99 / Doc 91–100) ────────────────────────
  { id: 90, type: 'receive',        label: '退職金',             description: '退職金 +200,000円',       moneyAmount: 200_000 },
  { id: 91, type: 'receive',        label: '年金生活',           description: '年金 +50,000円',          moneyAmount:  50_000 },
  { id: 92, type: 'salary',         label: '最後の給料日',       description: '最後の給料をもらう！' },
  { id: 93, type: 'pay',            label: '世界一周旅行',       description: '旅行費用 -50,000円',      moneyAmount: -50_000 },
  { id: 94, type: 'receive',        label: '投資成功',           description: '最後の投資利益 +80,000円', moneyAmount: 80_000 },
  { id: 95, type: 'pay',            label: '孫へプレゼント',     description: 'プレゼント代 -20,000円',  moneyAmount: -20_000 },
  { id: 96, type: 'receive',        label: '悠々自適',           description: '豊かな老後 +30,000円',    moneyAmount: 30_000 },
  { id: 97, type: 'receive',        label: '資産整理',           description: '整理益 +50,000円',        moneyAmount: 50_000 },
  { id: 98, type: 'blank',          label: '人生を振り返る',     description: '長い人生でした…' },
  { id: 99, type: 'goal',           label: 'ゴール！',           description: '人生を全うしました！' },
]

export const BOARD_SIZE = SQUARES.length
