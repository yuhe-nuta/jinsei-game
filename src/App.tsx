import { useGameStore } from './store/gameStore'
import TitleScreen from './screens/TitleScreen'
import SetupScreen from './screens/SetupScreen'
import GameScreen from './screens/GameScreen'
import ResultScreen from './screens/ResultScreen'

export default function App() {
  const phase = useGameStore((s) => s.phase)

  if (phase === 'title')   return <TitleScreen />
  if (phase === 'setup')   return <SetupScreen />
  if (phase === 'playing') return <GameScreen />
  if (phase === 'result')  return <ResultScreen />
  return null
}
