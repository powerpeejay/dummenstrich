import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'dummer-strich-game-state'

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return parsed.players || []
    }
  } catch {}
  return []
}

function saveState(players) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ players, version: '1.0.0' }))
}

export function useGameState() {
  const [players, setPlayers] = useState(loadState)
  const [lastWinner, setLastWinner] = useState(null)
  const [isSelectMode, setIsSelectMode] = useState(false)

  useEffect(() => {
    saveState(players)
  }, [players])

  const addPlayer = useCallback((name) => {
    const trimmed = name.trim()
    if (!trimmed) return false
    if (trimmed.length > 20) return false

    const duplicate = players.some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    )
    if (duplicate) return false

    setPlayers((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: trimmed, striche: 0 },
    ])
    return true
  }, [players])

  const removePlayer = useCallback((id) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id))
    setLastWinner((prev) => (prev?.id === id ? null : prev))
  }, [])

  const startSelection = useCallback(() => {
    if (players.length < 2) return
    setIsSelectMode(true)
    setLastWinner(null)
  }, [players])

  const cancelSelection = useCallback(() => {
    setIsSelectMode(false)
  }, [])

  const giveStrich = useCallback((id) => {
    const player = players.find((p) => p.id === id)
    if (!player) return
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, striche: p.striche + 1 } : p
      )
    )
    setLastWinner(player)
    setIsSelectMode(false)
  }, [players])

  const resetGame = useCallback(() => {
    setPlayers([])
    setLastWinner(null)
    setIsSelectMode(false)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return {
    players,
    lastWinner,
    isSelectMode,
    addPlayer,
    removePlayer,
    startSelection,
    cancelSelection,
    giveStrich,
    resetGame,
  }
}
