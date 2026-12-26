import {
  MAX_PLAYERS,
  MIN_PLAYERS,
  activePlayers,
  addPlayer,
  removePlayer,
  restorePlayer,
  type Game,
} from '#/game/game'
import { updateGame } from '#/game/store'
import { AddPlayerForm } from './AddPlayerForm'

const ACTION =
  'min-h-11 shrink-0 px-2 font-bold underline underline-offset-4 hover:no-underline disabled:no-underline disabled:opacity-60'

export function PlayersPanel({ game }: { game: Game }) {
  const active = activePlayers(game).length
  const full = active >= MAX_PLAYERS
  const atMinimum = active <= MIN_PLAYERS

  return (
    <details>
      <summary className="btn w-full">Ajouter ou retirer un joueur</summary>
      <div className="ribbon mt-3">
        <div className="p-4">
          <ul className="divide-y-2 divide-sky">
            {game.players.map(({ id, name, left }) => (
              <li key={id} className="flex items-center justify-between gap-3">
                <span className="min-w-0 text-xl font-bold wrap-anywhere">{name}</span>
                {left ? (
                  <button
                    type="button"
                    className={ACTION}
                    disabled={full}
                    aria-label={`Faire revenir ${name}`}
                    onClick={() => updateGame((current) => restorePlayer(current, id))}
                  >
                    Faire revenir
                  </button>
                ) : (
                  <button
                    type="button"
                    className={`${ACTION} text-flame`}
                    disabled={atMinimum}
                    aria-label={`Retirer ${name}`}
                    onClick={() => updateGame((current) => removePlayer(current, id))}
                  >
                    Retirer
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-2">
            {atMinimum
              ? `Il faut garder au moins ${MIN_PLAYERS} joueurs.`
              : 'Un joueur retiré garde ses points dans le tableau, mais ne peut plus gagner.'}
          </p>
          <AddPlayerForm
            names={game.players.map((player) => player.name)}
            full={full}
            help="Un nouveau joueur commence à 0 point."
            onAdd={(name) => updateGame((current) => addPlayer(current, name))}
          />
        </div>
      </div>
    </details>
  )
}
