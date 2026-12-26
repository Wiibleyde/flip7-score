import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { PageTitle } from '#/components/Band'
import { ConfirmDialog } from '#/components/ConfirmDialog'
import { HandEditor } from '#/components/HandEditor'
import { Message, WithGame } from '#/components/Page'
import {
  commitDraft,
  missingPlayers,
  participants,
  removeRound,
  roundAt,
  setEntry,
  type Game,
  type Round,
} from '#/game/game'
import { isFlip7, scoreEntry, toggleBust, type Entry } from '#/game/scoring'
import { updateGame } from '#/game/store'

export const Route = createFileRoute('/manche/$numero')({
  head: ({ params }) => ({ meta: [{ title: `Manche ${params.numero}, Flip 7` }] }),
  component: RoundPage,
})

function RoundPage() {
  const { numero } = Route.useParams()
  const index = Number(numero) - 1
  return (
    <WithGame>
      {(game) => {
        const round = roundAt(game, index)
        return round ? (
          <RoundEditor key={index} game={game} round={round} index={index} />
        ) : (
          <Message text="Cette manche n'existe pas." to="/partie" label="Voir le tableau" />
        )
      }}
    </WithGame>
  )
}

function entrySummary(entry: Entry | undefined): string {
  if (!entry) return 'à saisir'
  if (entry.kind === 'absent') return 'absent'
  if (entry.kind === 'bust') return 'sauté'
  return `${scoreEntry(entry)} pts`
}

function RoundEditor({ game, round, index }: { game: Game; round: Round; index: number }) {
  const navigate = useNavigate()
  const isDraft = index === game.rounds.length
  const players = participants(game, index)
  const [selectedId, setSelectedId] = useState(
    (missingPlayers(game, index)[0] ?? players[0]!).id,
  )
  const [confirming, setConfirming] = useState(false)

  const position = Math.max(0, players.findIndex((player) => player.id === selectedId))
  const active = players[position]!
  const activeId = active.id
  const entry = round[activeId]
  const inTurnOrder = [...players.slice(position + 1), ...players.slice(0, position)]
  const nextPlayer = inTurnOrder.find((player) => !round[player.id])

  const change = (update: (entry: Entry | undefined) => Entry | undefined) =>
    updateGame((current) =>
      setEntry(current, index, activeId, update(roundAt(current, index)?.[activeId])),
    )

  function finish() {
    if (isDraft) updateGame(commitDraft)
    void navigate({ to: '/partie' })
  }

  return (
    <>
      <PageTitle>{`Manche ${index + 1}`}</PageTitle>

      <div role="group" aria-label="Joueurs" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1">
        {players.map((player) => (
          <button
            key={player.id}
            type="button"
            aria-pressed={player.id === activeId}
            onClick={() => setSelectedId(player.id)}
            className="min-h-12 shrink-0 rounded-md border-3 border-ink bg-white px-3 leading-tight hover:bg-paper active:bg-sun aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className="block font-bold">{player.name}</span>
            <span className="block text-sm">{entrySummary(round[player.id])}</span>
          </button>
        ))}
      </div>

      <h2 className="mt-4 mb-3 text-xl font-bold wrap-anywhere">Cartes de {active.name}</h2>
      <HandEditor entry={entry} onChange={change} />

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/partie" className="btn grow">Voir le tableau</Link>
        {!isDraft && (
          <button type="button" className="btn btn-danger grow" onClick={() => setConfirming(true)}>
            Supprimer la manche
          </button>
        )}
      </div>

      <div className="sticky bottom-0 -mx-4 mt-5 border-t-3 border-ink bg-sky px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-stretch gap-3">
          <p aria-live="polite" className="min-w-16 text-center">
            <span className="block font-display text-4xl leading-none">{scoreEntry(entry)}</span>
            <span className="text-sm font-bold">{entry?.kind === 'bust' ? 'sauté' : isFlip7(entry) ? 'Flip 7 !' : 'points'}</span>
          </p>
          <button
            type="button"
            className="btn btn-danger"
            aria-pressed={entry?.kind === 'bust'}
            onClick={() => change(toggleBust)}
          >
            Sauté
          </button>
          {nextPlayer && entry ? (
            <button
              type="button"
              className="btn btn-main min-w-0 grow wrap-anywhere"
              onClick={() => setSelectedId(nextPlayer.id)}
            >
              Passer à {nextPlayer.name}
            </button>
          ) : (
            <button type="button" className="btn btn-main min-w-0 grow" disabled={!entry} onClick={finish}>
              {!entry ? 'Choisis ses cartes' : isDraft ? 'Valider la manche' : 'Terminer la correction'}
            </button>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirming}
        title={`Supprimer la manche ${index + 1} ?`}
        text="Les totaux seront recalculés sans elle."
        confirmLabel="Supprimer"
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          updateGame((current) => removeRound(current, index))
          void navigate({ to: '/partie' })
        }}
      />
    </>
  )
}
