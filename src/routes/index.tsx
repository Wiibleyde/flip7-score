import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Logo } from '#/components/deco/Logo'
import { ConfirmDialog } from '#/components/ConfirmDialog'
import { Loading, Page } from '#/components/Page'
import { SetupForm } from '#/components/SetupForm'
import { DEFAULT_TARGET, activePlayers, createGame, outcome, type Game } from '#/game/game'
import { startGame, useGameState } from '#/game/store'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { ready, game } = useGameState()
  const navigate = useNavigate()
  const [pending, setPending] = useState<Game | null>(null)

  const hasScores =
    !!game && (game.rounds.length > 0 || Object.keys(game.draft).length > 0)
  const inProgress = !!game && hasScores && outcome(game).status !== 'won'

  function launch(next: Game) {
    startGame(next)
    void navigate({ to: '/partie' })
  }

  return (
    <Page>
      <Logo />
      {!ready && <Loading />}
      {ready && (
        <>
          {game && (
            <Link to="/partie" className="btn btn-main mb-6 w-full">
              {inProgress ? 'Reprendre la partie en cours' : 'Revoir le dernier tableau'}
            </Link>
          )}
          <SetupForm
            initialNames={game ? activePlayers(game).map((player) => player.name) : []}
            initialTarget={game?.target ?? DEFAULT_TARGET}
            onStart={(names, target) => {
              const next = createGame(names, target)
              if (inProgress) setPending(next)
              else launch(next)
            }}
          />
        </>
      )}
      <p className="mt-6 text-center">Projet personnel, sans lien avec l'éditeur de Flip 7.</p>
      <ConfirmDialog
        open={pending !== null}
        title="Remplacer la partie ?"
        text="Les scores de la partie en cours seront effacés."
        confirmLabel="Effacer et commencer"
        onClose={() => setPending(null)}
        onConfirm={() => pending && launch(pending)}
      />
    </Page>
  )
}