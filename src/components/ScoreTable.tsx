import { Link } from '@tanstack/react-router'
import { standings, type Game } from '#/game/game'
import { isFlip7, scoreEntry, type Entry } from '#/game/scoring'

function rankLabel(rank: number | null) {
  if (rank === null) return 'a quitté'
  return rank === 1 ? '1er' : `${rank}e`
}

function Score({ entry }: { entry: Entry | undefined }) {
  if (!entry) return <span className="font-bold text-flame">à saisir</span>
  if (entry.kind === 'absent') {
    return (
      <>
        <span aria-hidden="true">-</span>
        <span className="sr-only">absent</span>
      </>
    )
  }
  if (entry.kind === 'bust') return <span className="font-bold text-flame">sauté</span>
  return (
    <>
      <span className="font-display text-2xl leading-none">{scoreEntry(entry)}</span>
      {isFlip7(entry) && <span className="block text-sm leading-none font-bold">Flip 7</span>}
    </>
  )
}

export function ScoreTable({ game }: { game: Game }) {
  const rows = standings(game)
  const started = game.rounds.length > 0
  return (
    <div className="panel p-1.5">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tableau des scores">
        <table className="w-full border-collapse text-center">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 w-14 bg-white p-1 text-sm">Manche</th>
              {rows.map(({ player }) => (
                <th key={player.id} scope="col" className={`min-w-17 px-1 pt-3 pb-2 align-bottom leading-tight font-bold hyphens-auto wrap-break-word ${player.name.length > 9 ? 'text-sm' : ''}`}>
                  {player.name}
                </th>
              ))}
            </tr>
            <tr className="border-y-3 border-ink bg-sun">
              <th scope="row" className="sticky left-0 z-10 bg-sun p-1 font-bold">Total</th>
              {rows.map(({ player, total, rank }) => (
                <td key={player.id} className="px-1 py-2">
                  <span className="block font-display text-4xl leading-none">{total}</span>
                  {started && <span className="text-sm leading-none font-bold">{rankLabel(rank)}</span>}
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {game.rounds.map((round, index) => (
              <tr key={index} className="border-t-2 border-sky first:border-t-0">
                <th scope="row" className="sticky left-0 z-10 bg-white p-0">
                  <Link
                    to="/manche/$numero"
                    params={{ numero: String(index + 1) }}
                    aria-label={`Corriger la manche ${index + 1}`}
                    className="flex min-h-12 items-center justify-center font-display text-2xl underline decoration-2 underline-offset-4 hover:bg-sky active:bg-sun"
                  >
                    {index + 1}
                  </Link>
                </th>
                {game.players.map((player) => (
                  <td key={player.id} className="px-1 py-1">
                    <Score entry={round[player.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t-2 border-sky p-3 text-center">
        {started
          ? 'Touche le numéro d’une manche pour la corriger.'
          : 'Les manches s’ajouteront ici au fil de la partie.'}
      </p>
    </div>
  )
}