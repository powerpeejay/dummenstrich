import { useState, useRef, useEffect } from 'react'

export default function PlayerInput({ onAdd }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const trimmed = name.trim()
    if (!trimmed) {
      setError('Name darf nicht leer sein')
      return
    }
    if (trimmed.length > 20) {
      setError('Max. 20 Zeichen')
      return
    }

    const success = onAdd(trimmed)
    if (success) {
      setName('')
      inputRef.current?.focus()
    } else {
      setError('Spieler existiert bereits')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="flex-1">
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setError('')
          }}
          placeholder="Name eingeben..."
          autoComplete="off"
          enterKeyHint="done"
          className="w-full h-14 px-4 rounded-xl bg-surface text-lg text-gray-100 placeholder-gray-500 border-2 border-transparent focus:border-primary focus:outline-none"
        />
        {error && (
          <p className="text-danger text-sm mt-1 ml-1">{error}</p>
        )}
      </div>
      <button
        type="submit"
        className="h-14 px-5 rounded-xl bg-primary hover:bg-primary-light active:scale-95 text-white font-bold text-lg transition-all shrink-0"
      >
        +
      </button>
    </form>
  )
}
