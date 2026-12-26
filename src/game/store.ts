import { useSyncExternalStore } from 'react'
import type { Game } from './game'
import { loadGame, onExternalChange, saveGame } from './storage'

export type GameState = {
  ready: boolean
  game: Game | null
  saveFailed: boolean
}

const SERVER_STATE: GameState = { ready: false, game: null, saveFailed: false }

let state: GameState = SERVER_STATE
const listeners = new Set<() => void>()

function publish(next: GameState) {
  state = next
  listeners.forEach((listener) => listener())
}

function snapshot(): GameState {
  if (!state.ready) state = { ready: true, game: loadGame(), saveFailed: false }
  return state
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  const stop = onExternalChange(() =>
    publish({ ready: true, game: loadGame(), saveFailed: false }),
  )
  return () => {
    listeners.delete(listener)
    stop()
  }
}

export function useGameState(): GameState {
  return useSyncExternalStore(subscribe, snapshot, () => SERVER_STATE)
}

export function startGame(game: Game) {
  publish({ ready: true, game, saveFailed: !saveGame(game) })
}

export function updateGame(change: (game: Game) => Game) {
  const { game } = snapshot()
  if (game) startGame(change(game))
}
