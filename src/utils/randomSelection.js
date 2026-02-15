export function randomSelection(players) {
  if (players.length === 0) return null
  const index = Math.floor(Math.random() * players.length)
  return players[index]
}
