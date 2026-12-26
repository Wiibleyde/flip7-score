import type { Game } from './game'
import type { Entry } from './scoring'

const KEY = 'flip7-score:game'

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isNumbers = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every(Number.isFinite)

function isEntry(value: unknown): value is Entry {
  if (!isObject(value)) return false
  if (value.kind === 'absent') return true
  if (value.kind === 'bust') {
    return value.previous === undefined || isEntry(value.previous)
  }
  if (value.kind === 'manual') return Number.isFinite(value.score)
  return (
    value.kind === 'cards' &&
    isNumbers(value.numbers) &&
    isNumbers(value.bonuses) &&
    typeof value.double === 'boolean'
  )
}

const isRound = (value: unknown) =>
  isObject(value) && Object.values(value).every(isEntry)

export function parseGame(raw: string | null): Game | null {
  if (!raw) return null
  try {
    const data: unknown = JSON.parse(raw)
    const valid =
      isObject(data) &&
      data.version === 1 &&
      Number.isFinite(data.target) &&
      Array.isArray(data.players) &&
      data.players.every(
        (p) =>
          isObject(p) &&
          typeof p.id === 'string' &&
          typeof p.name === 'string' &&
          (p.left === undefined || typeof p.left === 'boolean'),
      ) &&
      Array.isArray(data.rounds) &&
      data.rounds.every(isRound) &&
      isRound(data.draft)
    return valid ? (data as Game) : null
  } catch {
    return null
  }
}

export function loadGame(): Game | null {
  try {
    return parseGame(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function saveGame(game: Game): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(game))
    return true
  } catch {
    return false
  }
}

export function onExternalChange(listener: () => void): () => void {
  const handler = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) listener()
  }
  window.addEventListener('storage', handler)
  return () => window.removeEventListener('storage', handler)
}
