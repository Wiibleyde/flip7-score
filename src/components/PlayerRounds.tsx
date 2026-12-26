import { Link } from '@tanstack/react-router'
import type { Game } from '#/game/game'
import { isFlip7, scoreEntry, type Entry } from '#/game/scoring'
import { Modal } from './Modal'

function summary(entry: Entry | undefined): string {
  if (!entry) return 'à saisir'
  if (entry.kind === 'absent') return 'absent'
  if (entry.kind === 'bust') return 'sauté'
  return isFlip7(entry) ? `${scoreEntry(entry)}, Flip 7` : String(scoreEntry(entry))
}

type Props = { game: Game; playerId: string | null; onClose: () => void }

export function PlayerRounds({ game, playerId, onClose }: Props) {
  const player = game.players.find((p) => p.id === playerId)
  return (
    <Modal open={!!player} title={player?.name ?? ''} onClose={onClose}>
      {player && game.rounds.length > 0 && (
        <>
          <p className="mt-1">Touche une manche pour la corriger.</p>
          <ul className="mt-3 divide-y-2 divide-sky">
            {game.rounds.map((round, index) => {
              const entry = round[player.id]
              const row = 'flex min-h-12 items-center justify-between gap-3 text-lg font-bold'
              return (
                <li key={index}>
                  {entry?.kind === 'absent' ? (
                    <span className={row}>
                      <span>Manche {index + 1}</span>
                      <span>absent</span>
                    </span>
                  ) : (
                    <Link
                      to="/manche/$numero"
                      params={{ numero: String(index + 1) }}
                      search={{ joueur: player.id }}
                      className={`${row} hover:bg-sky active:bg-sun`}
                    >
                      <span className="underline underline-offset-4">Manche {index + 1}</span>
                      <span>{summary(entry)}</span>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </>
      )}
      {game.rounds.length === 0 && <p className="mt-2">Aucune manche validée pour le moment.</p>}
      <button type="button" className="btn mt-4 w-full" onClick={onClose}>Fermer</button>
    </Modal>
  )
}
