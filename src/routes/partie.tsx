import { Link, createFileRoute } from '@tanstack/react-router'
import { PageTitle } from '#/components/Band'
import { WithGame } from '#/components/Page'
import { PlayersPanel } from '#/components/PlayersPanel'
import { ScoreChart } from '#/components/ScoreChart'
import { ScoreTable } from '#/components/ScoreTable'
import { activePlayers, createGame, outcome, type Game } from '#/game/game'
import { startGame } from '#/game/store'

export const Route = createFileRoute('/partie')({
  head: () => ({ meta: [{ title: 'Tableau des scores, Flip 7' }] }),
  component: () => <WithGame>{(game) => <Board game={game} />}</WithGame>,
})

function Board({ game }: { game: Game }) {
  const result = outcome(game)
  const next = game.rounds.length + 1
  const draftStarted = Object.keys(game.draft).length > 0

  return (
    <>
      <PageTitle>
        {result.status === 'won' ? `${result.winner.name} gagne !` : `Partie en ${game.target} points`}
      </PageTitle>

      {result.status === 'tie' && (
        <p role="status" className="mb-4 text-center text-lg font-bold">
          Égalité entre {result.players.map((player) => player.name).join(' et ')} : il faut une manche de plus.
        </p>
      )}

      <ScoreTable game={game} />
      {result.status === 'won' && <ScoreChart game={game} />}

      <div className="mt-5 flex flex-col gap-3">
        {result.status === 'won' ? (
          <button
            type="button"
            className="btn btn-main"
            onClick={() => startGame(createGame(activePlayers(game).map((p) => p.name), game.target))}
          >
            Rejouer avec les mêmes joueurs
          </button>
        ) : (
          <Link to="/manche/$numero" params={{ numero: String(next) }} className="btn btn-main">
            {draftStarted ? `Reprendre la manche ${next}` : `Saisir la manche ${next}`}
          </Link>
        )}
        {result.status !== 'won' && <PlayersPanel game={game} />}
        <Link to="/" className="btn">Nouvelle partie</Link>
      </div>
    </>
  )
}
