import { describe, expect, test } from 'bun:test'
import {
  addPlayer,
  commitDraft,
  createGame,
  missingPlayers,
  outcome,
  participants,
  progression,
  removePlayer,
  removeRound,
  restorePlayer,
  setEntry,
  standings,
  totalOf,
  type Game,
} from './game'
import {
  scoreEntry,
  scoreFormula,
  toggleBonus,
  toggleBust,
  toggleDouble,
  toggleNumber,
  type CardsEntry,
  type Entry,
} from './scoring'
import { parseGame } from './storage'

const cards = (numbers: number[], bonuses: number[] = [], double = false): CardsEntry => ({
  kind: 'cards',
  numbers,
  bonuses,
  double,
})
const manual = (score: number): Entry => ({ kind: 'manual', score })

function play(game: Game, scores: number[]): Game {
  const filled = game.players.reduce(
    (g, p, i) => setEntry(g, g.rounds.length, p.id, manual(scores[i]!)),
    game,
  )
  return commitDraft(filled)
}

describe('score d’une main', () => {
  test('additionne les numéros', () => {
    expect(scoreEntry(cards([5, 8, 12]))).toBe(25)
  })
  test('x2 ne double que les numéros, pas les bonus', () => {
    expect(scoreEntry(cards([5, 10], [4], true))).toBe(34)
  })
  test('Flip 7 ajoute 15 points non doublés', () => {
    expect(scoreEntry(cards([0, 1, 2, 3, 4, 5, 6]))).toBe(36)
    expect(scoreEntry(cards([0, 1, 2, 3, 4, 5, 6], [10], true))).toBe(67)
  })
  test('un bonus seul compte, sauter vaut zéro', () => {
    expect(scoreEntry(cards([], [6]))).toBe(6)
    expect(scoreEntry({ kind: 'bust' })).toBe(0)
  })
})

test('le calcul affiché suit les cartes', () => {
  expect(scoreFormula(cards([7, 9], [6]))).toBe('7 + 9 + 6 = 22')
  expect(scoreFormula(cards([7, 9], [6], true))).toBe('(7 + 9) × 2 + 6 = 38')
  expect(scoreFormula(cards([5], [], true))).toBe('5 × 2 = 10')
  expect(scoreFormula(cards([], [], true))).toBe('0 × 2 = 0')
  expect(scoreFormula(cards([0, 1, 2, 3, 4, 5, 6]))).toBe('0 + 1 + 2 + 3 + 4 + 5 + 6 + 15 (Flip 7) = 36')
})

describe('sélection des cartes', () => {
  test('retirer la dernière carte efface la saisie', () => {
    expect(toggleNumber(toggleNumber(undefined, 0), 0)).toBeUndefined()
    expect(toggleDouble(toggleDouble(undefined))).toBeUndefined()
  })
  test('un huitième numéro est refusé', () => {
    const seven = cards([0, 1, 2, 3, 4, 5, 6])
    expect(toggleNumber(seven, 7)).toEqual(seven as never)
    expect(toggleNumber(seven, 6)).toEqual(cards([0, 1, 2, 3, 4, 5]) as never)
  })
  test('choisir une carte remplace « sauté »', () => {
    expect(toggleBonus({ kind: 'bust' }, 4)).toEqual(cards([], [4]) as never)
  })
})

describe('sauté', () => {
  test('annuler « sauté » rend la main ou le score saisi', () => {
    for (const entry of [cards([3, 7], [4], true), manual(42)]) {
      const bust = toggleBust(entry)
      expect(scoreEntry(bust)).toBe(0)
      expect(toggleBust(bust)).toEqual(entry)
    }
    expect(toggleBust(toggleBust(undefined))).toBeUndefined()
  })
  test('toucher une carte après « sauté » repart de la main gardée', () => {
    expect(toggleNumber(toggleBust(cards([3, 7])), 9)).toEqual(cards([3, 7, 9]) as never)
  })
})

describe('arrivées et départs', () => {
  const fill = (game: Game, scores: Record<string, number>) =>
    commitDraft(
      Object.entries(scores).reduce(
        (g, [id, score]) => setEntry(g, g.rounds.length, id, manual(score)),
        game,
      ),
    )
  const start = fill(createGame(['Ana', 'Bob', 'Cid'], 200), { p1: 50, p2: 20, p3: 10 })

  test('un retardataire est absent des manches passées et attendu ensuite', () => {
    const game = addPlayer(start, 'Dan')
    expect(totalOf(game, 'p4')).toBe(0)
    expect(participants(game, 0)).toHaveLength(3)
    expect(missingPlayers(game, 1)).toHaveLength(4)
  })
  test('un départ ne bloque pas la saisie et garde les points', () => {
    const game = fill(removePlayer(start, 'p1'), { p2: 5, p3: 5 })
    expect(game.rounds).toHaveLength(2)
    expect(totalOf(game, 'p1')).toBe(50)
    expect(standings(game).map((s) => s.rank)).toEqual([null, 1, 2])
  })
  test('un joueur parti ne gagne pas et peut revenir', () => {
    const tie = fill(start, { p1: 150, p2: 180, p3: 0 })
    expect(outcome(tie).status).toBe('tie')
    const left = removePlayer(tie, 'p1')
    expect(outcome(left)).toMatchObject({ status: 'won', winner: { name: 'Bob' } })
    expect(outcome(restorePlayer(left, 'p1')).status).toBe('tie')
  })
  test('un joueur ajouté par erreur disparaît complètement', () => {
    const game = removePlayer(addPlayer(start, 'Dan'), 'p4')
    expect(game).toEqual(start)
  })
  test('la courbe suit les manches jouées par chacun', () => {
    const joined = addPlayer(removePlayer(start, 'p3'), 'Dan')
    const game = fill(joined, { p1: 10, p2: 10, p4: 30 })
    const points = Object.fromEntries(progression(game).map((l) => [l.player.name, l.points]))
    expect(points.Ana).toEqual([{ round: 0, total: 0 }, { round: 1, total: 50 }, { round: 2, total: 60 }])
    expect(points.Cid).toHaveLength(2)
    expect(points.Dan).toEqual([{ round: 1, total: 0 }, { round: 2, total: 30 }])
    expect(parseGame(JSON.stringify(game))).toEqual(game)
  })
})

describe('partie', () => {
  const base = createGame(['Ana', 'Bob', 'Cid'], 200)

  test('la manche n’est validée que si tout le monde est saisi', () => {
    const partial = setEntry(base, 0, 'p1', manual(20))
    expect(missingPlayers(partial, 0).map((p) => p.name)).toEqual(['Bob', 'Cid'])
    expect(commitDraft(partial)).toBe(partial)
  })
  test('classement avec ex æquo', () => {
    const game = play(base, [30, 30, 10])
    expect(standings(game).map((s) => s.rank)).toEqual([1, 1, 3])
  })
  test('le plus haut total gagne une fois l’objectif atteint', () => {
    const game = play(play(base, [150, 160, 0]), [55, 60, 0])
    expect(outcome(game)).toMatchObject({ status: 'won', total: 220, winner: { name: 'Bob' } })
  })
  test('une égalité en tête prolonge la partie', () => {
    const tie = play(base, [200, 200, 0])
    expect(outcome(tie).status).toBe('tie')
    expect(outcome(play(tie, [1, 0, 0])).status).toBe('won')
  })
  test('corriger ou supprimer une manche recalcule tout', () => {
    const game = play(play(base, [200, 0, 0]), [5, 5, 5])
    const fixed = setEntry(game, 0, 'p1', manual(20))
    expect(totalOf(fixed, 'p1')).toBe(25)
    expect(outcome(fixed).status).toBe('playing')
    expect(totalOf(removeRound(game, 0), 'p1')).toBe(5)
  })
  test('une sauvegarde se relit, une sauvegarde abîmée est ignorée', () => {
    const game = play(base, [1, 2, 3])
    expect(parseGame(JSON.stringify(game))).toEqual(game)
    expect(parseGame('{oups')).toBeNull()
    expect(parseGame('{"version":1,"players":[]}')).toBeNull()
  })
})