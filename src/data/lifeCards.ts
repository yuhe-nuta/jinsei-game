import type { LifeCard } from '../types/card'

export const LIFE_CARDS: LifeCard[] = [
  { id: 1,  title: 'マイホーム',     description: '夢のマイホームを購入',  value: 500_000 },
  { id: 2,  title: '世界一周旅行',   description: '世界を旅した記念',      value: 300_000 },
  { id: 3,  title: 'ペット',         description: '可愛いペットと暮らす',  value: 200_000 },
  { id: 4,  title: '趣味の達人',     description: '趣味を極めた証',        value: 250_000 },
  { id: 5,  title: 'ベストセラー作家', description: '本を出版して大ヒット', value: 600_000 },
  { id: 6,  title: 'スポーツ優勝',   description: '大会で優勝した記念',    value: 400_000 },
  { id: 7,  title: '友情の証',       description: '生涯の友との出会い',    value: 350_000 },
  { id: 8,  title: '事業成功',       description: '起業して成功した証',    value: 800_000 },
  { id: 9,  title: '名誉賞受賞',     description: '社会貢献が認められた',  value: 700_000 },
  { id: 10, title: '発明特許',       description: '発明品が認められた',    value: 1_000_000 },
]

export const LIFE_CARD_AVG_VALUE = Math.round(
  LIFE_CARDS.reduce((sum, c) => sum + c.value, 0) / LIFE_CARDS.length
)
