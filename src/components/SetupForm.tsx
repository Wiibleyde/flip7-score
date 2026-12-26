import { useState } from 'react'
import { MAX_PLAYERS, MIN_PLAYERS } from '#/game/game'
import { AddPlayerForm } from './AddPlayerForm'

type Props = {
  initialNames: string[]
  initialTarget: number
  onStart: (names: string[], target: number) => void
}

export function SetupForm({ initialNames, initialTarget, onStart }: Props) {
  const [names, setNames] = useState(initialNames)
  const [target, setTarget] = useState(String(initialTarget))

  const goal = Number(target)
  const goalValid = Number.isInteger(goal) && goal >= 1 && goal <= 9999

  return (
    <section className="ribbon">
      <div className="p-4 sm:p-6">
        <h2 className="font-display text-3xl leading-none">Qui joue ?</h2>

        {names.length > 0 && (
          <ul className="mt-3 divide-y-2 divide-sky">
            {names.map((name) => (
              <li key={name} className="flex items-center justify-between gap-3">
                <span className="min-w-0 text-xl font-bold wrap-anywhere">{name}</span>
                <button
                  type="button"
                  className="min-h-11 shrink-0 px-2 font-bold text-flame underline underline-offset-4 hover:no-underline active:text-ink"
                  aria-label={`Retirer ${name}`}
                  onClick={() => setNames(names.filter((n) => n !== name))}
                >
                  Retirer
                </button>
              </li>
            ))}
          </ul>
        )}

        <AddPlayerForm
          names={names}
          full={names.length >= MAX_PLAYERS}
          help="Dans l’ordre de la table, 16 lettres maximum."
          onAdd={(name) => setNames([...names, name])}
        />

        <div className="mt-5">
          <label htmlFor="target" className="block font-bold">Points à atteindre</label>
          <input
            id="target"
            className="field mt-1 max-w-32"
            inputMode="numeric"
            value={target}
            aria-invalid={!goalValid}
            aria-describedby="target-help"
            onChange={(event) => setTarget(event.target.value.replace(/\D/g, ''))}
          />
          <p id="target-help" className={goalValid ? 'mt-1' : 'mt-1 font-bold text-flame'}>
            {goalValid ? 'La règle du jeu dit 200.' : 'Entre un nombre de 1 à 9999.'}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-main mt-6 w-full"
          disabled={names.length < MIN_PLAYERS || !goalValid}
          onClick={() => onStart(names, goal)}
        >
          {names.length < MIN_PLAYERS ? `Ajoute au moins ${MIN_PLAYERS} joueurs` : 'Commencer la partie'}
        </button>
      </div>
    </section>
  )
}