import { useEffect, useState } from 'react'

export default function WinnerDisplay({ winner }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (winner) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), 4000)
      return () => clearTimeout(timer)
    } else {
      setVisible(false)
    }
  }, [winner])

  if (!visible || !winner) return null

  return (
    <div className="animate-slide-down rounded-2xl bg-accent text-black p-5 text-center">
      <p className="font-display text-2xl animate-pulse-scale">
        {winner.name} hat den Strich!
      </p>
    </div>
  )
}
