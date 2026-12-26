import { useRef, useState, type FormEvent } from 'react'
import { MAX_PLAYERS } from '#/game/game'

type Props = {
  names: string[]
  full: boolean
  help: string
  onAdd: (name: string) => void
}

export function AddPlayerForm({ names, full, help, onAdd }: Props) {
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)

  function add(event: FormEvent) {
    event.preventDefault()
    const name = draft.trim()
    input.current?.focus()
    if (!name) return setError('Écris un prénom avant de l’ajouter.')
    if (names.some((n) => n.toLowerCase() === name.toLowerCase())) {
      return setError(`${name} est déjà dans la liste.`)
    }
    onAdd(name)
    setDraft('')
    setError('')
  }

  return (
    <form onSubmit={add} className="mt-4">
      <label htmlFor="player" className="font-bold">Prénom</label>
      <div className="mt-1 flex gap-2">
        <input
          id="player"
          ref={input}
          className="field min-w-0"
          value={draft}
          maxLength={16}
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          disabled={full}
          aria-describedby="player-help"
          onChange={(event) => {
            setDraft(event.target.value)
            setError('')
          }}
        />
        <button type="submit" className="btn shrink-0" disabled={full}>Ajouter</button>
      </div>
      <p id="player-help" role="status" className={error ? 'mt-1 font-bold text-flame' : 'mt-1'}>
        {error || (full ? `${MAX_PLAYERS} joueurs maximum.` : help)}
      </p>
    </form>
  )
}
