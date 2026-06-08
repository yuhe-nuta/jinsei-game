import { collection, addDoc, getDocs, orderBy, query, limit } from 'firebase/firestore'
import { db } from './firebase'
import type { RankingEntry } from '../types/ranking'

export async function saveRanking(entry: RankingEntry): Promise<void> {
  await addDoc(collection(db, 'rankings'), entry)
}

export async function fetchRankings(count = 20): Promise<RankingEntry[]> {
  const q = query(collection(db, 'rankings'), orderBy('playedAt', 'desc'), limit(count))
  const snap = await getDocs(q)
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as RankingEntry))
}
