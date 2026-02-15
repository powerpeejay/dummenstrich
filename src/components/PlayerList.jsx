export default function PlayerList({ players, lastWinnerId, isSelectMode, onSelect, onRemove }) {
  if (players.length === 0) {
    return (
      <p className="text-center text-gray-500 text-lg py-8">
        Füge Spieler hinzu, um zu starten
      </p>
    )
  }

  return (
    <>
      {isSelectMode && (
        <p className="text-center text-accent text-sm font-bold animate-pulse">
          Tippe auf einen Spieler!
        </p>
      )}
      <ul className="space-y-2">
        {players.map((player) => (
          <li
            key={player.id}
            onClick={() => isSelectMode && onSelect(player.id)}
            className={`flex items-center justify-between h-16 px-4 rounded-xl transition-all
              ${isSelectMode
                ? 'bg-primary/30 border-2 border-primary cursor-pointer active:scale-[0.97] active:bg-primary/50'
                : lastWinnerId === player.id
                  ? 'bg-surface animate-highlight'
                  : 'bg-surface'
              }`}
          >
            <span className="text-lg font-medium truncate mr-3">
              {player.name}
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-accent font-bold text-lg tabular-nums">
                {player.striche}
              </span>
              {!isSelectMode && (
                <button
                  onClick={() => onRemove(player.id)}
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-gray-500 hover:text-danger hover:bg-white/5 active:scale-90 transition-all"
                  aria-label={`${player.name} entfernen`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18" /><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" /><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  </svg>
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
