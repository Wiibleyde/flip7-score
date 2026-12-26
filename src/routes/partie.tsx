import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Band } from '#/components/deco/Band'
import { Footer } from '#/components/Footer'
import { WithGame } from '#/components/Page'
import { PlayerRounds } from '#/components/PlayerRounds'
import { PlayersPanel } from '#/components/PlayersPanel'
import { ScoreChart } from '#/components/ScoreChart'
import { ScoreRibbon } from '#/components/ScoreRibbon'
import { ScoreTable } from '#/components/ScoreTable'
import { activePlayers, createGame, outcome, type Game } from '#/game/game'
import { startGame } from '#/game/store'

export const Route = createFileRoute('/partie')({
  head: () => ({ meta: [{ title: 'Classement, calculateur pour Flip 7' }] }),
  component: () => (
    <WithGame medal={(game) => ({ label: 'Objectif', value: String(game.target) })}>
      {(game) => <Board game={game} />}
    </WithGame>
  ),
})

function Board({ game }: { game: Game }) {
  const [playerId, setPlayerId] = useState<string | null>(null)
  const result = outcome(game)
  const next = game.rounds.length + 1
  const draftStarted = Object.keys(game.draft).length > 0

  return (
    <>
      {result.status === 'won' ? (
        <Band text={`${result.winner.name} gagne !`} />
      ) : (
        <h1 className="sr-only">Partie en {game.target} points</h1>
      )}

      {result.status === 'tie' && (
        <p role="status" className="mb-4 text-center text-lg font-bold">
          Égalité entre {result.players.map((player) => player.name).join(' et ')} : il faut une manche de plus.
        </p>
      )}

      <ScoreRibbon game={game} onSelect={setPlayerId} />
      <p className="mt-4 text-center font-bold">
        {game.rounds.length > 0
          ? 'Touche un joueur pour voir ou corriger ses manches.'
          : 'Le classement se mettra à jour après chaque manche.'}
      </p>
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
        {game.rounds.length > 0 && (
          <details>
            <summary className="btn w-full">Tableau de toutes les manches</summary>
            <div className="mt-3">
              <ScoreTable game={game} />
            </div>
          </details>
        )}
        {result.status !== 'won' && <PlayersPanel game={game} />}
        <Link to="/" className="btn">Nouvelle partie</Link>
      </div>

      <Footer />
      <PlayerRounds game={game} playerId={playerId} onClose={() => setPlayerId(null)} />
    </>
  )
}