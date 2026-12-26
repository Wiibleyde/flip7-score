import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { Game } from '#/game/game'
import { useGameState } from '#/game/store'

export function Page({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-2xl px-4 pb-8">{children}</main>
}

export function Loading() {
  return <p role="status" className="py-16 text-center text-lg">Chargement de la partie</p>
}

export function SaveWarning() {
  const { saveFailed } = useGameState()
  if (!saveFailed) return null
  return (
    <p role="alert" className="my-3 rounded-md border-3 border-flame bg-white p-3 font-bold text-flame">
      Le navigateur refuse d'enregistrer la partie. Garde cette page ouverte, sinon les scores seront perdus.
    </p>
  )
}

export function Message({ text, to, label }: { text: string; to: '/' | '/partie'; label: string }) {
  return (
    <div className="ribbon mt-10">
      <div className="p-5 text-center">
        <h1 className="text-xl font-bold">{text}</h1>
        <Link to={to} className="btn btn-main mt-4">{label}</Link>
      </div>
    </div>
  )
}

export function WithGame({ children }: { children: (game: Game) => ReactNode }) {
  const { ready, game } = useGameState()
  return (
    <Page>
      {!ready && <Loading />}
      {ready && !game && (
        <Message text="Aucune partie en cours sur cet appareil." to="/" label="Créer une partie" />
      )}
      <SaveWarning />
      {game && children(game)}
    </Page>
  )
}
