interface Props {
  currentPlayerName?: string
}

export default function GameHeader({ currentPlayerName }: Props) {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 flex items-center gap-3 shadow-md">
      <span className="text-2xl">🎲</span>
      <h1 className="text-xl font-black">人生ゲーム</h1>
      {currentPlayerName && (
        <span className="ml-auto text-sm opacity-80">{currentPlayerName} の番</span>
      )}
    </header>
  )
}
