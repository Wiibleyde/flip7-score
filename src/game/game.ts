import { scoreEntry, type Entry } from './scoring'

export const DEFAULT_TARGET = 200
export const MIN_PLAYERS = 2
export const MAX_PLAYERS = 18

export type Player = { id: string; name: string; left?: boolean }
export type Round = Record<string, Entry>
export type Game = {
  version: 1
  target: number
  players: Player[]
  rounds: Round[]
  draft: Round
}

export type Standing = { player: Player; total: number; rank: number | null }
export type Progression = {
  player: Player
  points: { round: number; total: number }[]
}

export function createGame(names: string[], target: number): Game {
  return {
    version: 1,
    target,
    players: names.map((name, index) => ({ id: `p${index + 1}`, name })),
    rounds: [],
    draft: {},
  }
}

export function totalOf(game: Game, playerId: string): number {
  return game.rounds.reduce(
    (total, round) => total + scoreEntry(round[playerId]),
    0,
  )
}

export function standings(game: Game): Standing[] {
  const totals = game.players.map((player) => ({
    player,
    total: totalOf(game, player.id),
  }))
  return totals.map((row) => ({
    ...row,
    rank: row.player.left
      ? null
      : 1 + totals.filter((o) => !o.player.left && o.total > row.total).length,
  }))
}

export type Outcome =
  | { status: 'playing' }
  | { status: 'tie'; players: Player[] }
  | { status: 'won'; winner: Player; total: number }

export function outcome(game: Game): Outcome {
  const leaders = standings(game).filter((row) => row.rank === 1)
  const [first] = leaders
  if (!first || first.total < game.target) return { status: 'playing' }
  if (leaders.length > 1) {
    return { status: 'tie', players: leaders.map((row) => row.player) }
  }
  return { status: 'won', winner: first.player, total: first.total }
}

export function roundAt(game: Game, index: number): Round | undefined {
  return index === game.rounds.length ? game.draft : game.rounds[index]
}

export function activePlayers(game: Game): Player[] {
  return game.players.filter((player) => !player.left)
}

export function participants(game: Game, index: number): Player[] {
  if (index === game.rounds.length) return activePlayers(game)
  return game.players.filter(
    (player) => game.rounds[index]?.[player.id]?.kind !== 'absent',
  )
}

export function missingPlayers(game: Game, index: number): Player[] {
  const round = roundAt(game, index)
  return participants(game, index).filter((player) => !round?.[player.id])
}

export function addPlayer(game: Game, name: string): Game {
  const lastId = Math.max(0, ...game.players.map((p) => Number(p.id.slice(1))))
  const id = `p${lastId + 1}`
  return {
    ...game,
    players: [...game.players, { id, name }],
    rounds: game.rounds.map((round) => ({ ...round, [id]: { kind: 'absent' } })),
  }
}

export function removePlayer(game: Game, id: string): Game {
  const hasPlayed = [...game.rounds, game.draft].some(
    (round) => round[id] && round[id].kind !== 'absent',
  )
  if (hasPlayed) return setLeft(game, id, true)
  const without = ({ [id]: _removed, ...rest }: Round): Round => rest
  return {
    ...game,
    players: game.players.filter((player) => player.id !== id),
    rounds: game.rounds.map(without),
    draft: without(game.draft),
  }
}

export function restorePlayer(game: Game, id: string): Game {
  return setLeft(game, id, false)
}

function setLeft(game: Game, id: string, left: boolean): Game {
  return {
    ...game,
    players: game.players.map((p) => (p.id === id ? { ...p, left } : p)),
  }
}

export function progression(game: Game): Progression[] {
  return game.players.flatMap((player) => {
    const played = game.rounds.flatMap((round, i) =>
      round[player.id]?.kind === 'absent' ? [] : [i],
    )
    const first = played[0]
    const last = played.at(-1)
    if (first === undefined || last === undefined) return []
    let total = 0
    const points = [{ round: first, total }]
    for (let i = first; i <= last; i++) {
      total += scoreEntry(game.rounds[i]?.[player.id])
      points.push({ round: i + 1, total })
    }
    return [{ player, points }]
  })
}

export function setEntry(
  game: Game,
  index: number,
  playerId: string,
  entry: Entry | undefined,
): Game {
  const update = (round: Round): Round => {
    const { [playerId]: _previous, ...rest } = round
    return entry ? { ...rest, [playerId]: entry } : rest
  }
  if (index === game.rounds.length) {
    return { ...game, draft: update(game.draft) }
  }
  return {
    ...game,
    rounds: game.rounds.map((round, i) => (i === index ? update(round) : round)),
  }
}

export function commitDraft(game: Game): Game {
  if (missingPlayers(game, game.rounds.length).length) return game
  const round: Round = { ...game.draft }
  for (const player of game.players) {
    if (player.left) round[player.id] = { kind: 'absent' }
  }
  return { ...game, rounds: [...game.rounds, round], draft: {} }
}

export function removeRound(game: Game, index: number): Game {
  return { ...game, rounds: game.rounds.filter((_, i) => i !== index) }
}
