import { useGameState } from './hooks/useGameState'
import PlayerInput from './components/PlayerInput'
import PlayerList from './components/PlayerList'
import StrichButton from './components/StrichButton'
import WinnerDisplay from './components/WinnerDisplay'

export default function App() {
  const {
    players,
    lastWinner,
    isSelectMode,
    addPlayer,
    removePlayer,
    startSelection,
    cancelSelection,
    giveStrich,
    resetGame,
  } = useGameState()

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto px-4 py-6">
      {/* Header */}
      <header className="text-center mb-6">
        <img
          src="./Dummenstrich_Bild.png"
          alt="Dummer Strich"
          className="w-full rounded-2xl object-cover mb-3"
        />
        <h1 className="font-display text-4xl text-accent tracking-tight">
          Dummer Strich
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {players.length} Spieler
        </p>
      </header>

      {/* Main */}
      <main className="flex-1 space-y-4">
        {!isSelectMode && <PlayerInput onAdd={addPlayer} />}

        <WinnerDisplay winner={lastWinner} />

        <StrichButton
          onClick={isSelectMode ? cancelSelection : startSelection}
          disabled={players.length < 2}
          isSelectMode={isSelectMode}
        />

        {players.length < 2 && players.length > 0 && (
          <p className="text-center text-gray-500 text-sm">
            Mindestens 2 Spieler benötigt
          </p>
        )}

        <PlayerList
          players={players}
          lastWinnerId={lastWinner?.id}
          isSelectMode={isSelectMode}
          onSelect={giveStrich}
          onRemove={removePlayer}
        />
      </main>

      {/* Footer */}
      {players.length > 0 && !isSelectMode && (
        <footer className="mt-6 pt-4 border-t border-white/10">
          <button
            onClick={resetGame}
            className="w-full h-12 rounded-xl text-gray-500 hover:text-danger hover:bg-white/5 active:scale-95 transition-all"
          >
            Neues Spiel
          </button>
        </footer>
      )}

      {/* Credits */}
      <div className="mt-8 pb-4 text-center text-xs text-gray-600 space-y-1">
        <p>Made with <span className="text-red-500">&#9829;</span> in Hamburg</p>
        <a
          href="https://www.paypal.com/pool/9mGfLpy95G?sr=wccr"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 underline"
        >
          Sponsor if you want
        </a>
      </div>
    </div>
  )
}
