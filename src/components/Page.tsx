import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { Game } from '#/game/game'
import { useGameState } from '#/game/store'
import { PageFrame } from './deco/Frame'
import { BottomMedal, Medal, type MedalContent } from './deco/Medal'

export function Page({ medal, children }: { medal?: MedalContent; children: ReactNode }) {
  return (
    <div className="card-back">
      <PageFrame />
      <Medal content={medal} />
      <BottomMedal />
      <main className="relative px-5 pt-21 pb-21 min-[360px]:px-6.5">{children}</main>
    </div>
  )
}

export function Loading() {
  return <p role="status" className="py-16 text-center text-lg">Chargement de la partie</p>
}

export function SaveWarning() {
  const { saveFailed } = useGameState()
  if (!saveFailed) return null
  return (
    <p role="alert" className="error my-3 text-base">
      Le navigateur refuse d'enregistrer la partie. Garde cette page ouverte, sinon les scores seront perdus.
    </p>
  )
}

export function Message({ text, to, label }: { text: string; to: '/' | '/partie'; label: string }) {
  return (
    <div className="panel mt-10">
      <div className="p-5 text-center">
        <h1 className="text-xl font-bold">{text}</h1>
        <Link to={to} className="btn btn-main mt-4">{label}</Link>
      </div>
    </div>
  )
}

type WithGameProps = {
  medal: (game: Game) => MedalContent | undefined
  children: (game: Game) => ReactNode
}

export function WithGame({ medal, children }: WithGameProps) {
  const { ready, game } = useGameState()
  return (
    <Page medal={game ? medal(game) : undefined}>
      {!ready && <Loading />}
      {ready && !game && (
        <Message text="Aucune partie en cours sur cet appareil." to="/" label="Créer une partie" />
      )}
      <SaveWarning />
      {game && children(game)}
    </Page>
  )
}