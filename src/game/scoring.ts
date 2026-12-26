export const NUMBER_CARDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const BONUS_CARDS = [2, 4, 6, 8, 10] as const
export const FLIP7_COUNT = 7
export const FLIP7_BONUS = 15

export type CardsEntry = {
  kind: 'cards'
  numbers: number[]
  bonuses: number[]
  double: boolean
}
export type ManualEntry = { kind: 'manual'; score: number }
export type BustEntry = { kind: 'bust'; previous?: CardsEntry | ManualEntry }
export type AbsentEntry = { kind: 'absent' }
export type Entry = CardsEntry | ManualEntry | BustEntry | AbsentEntry

export const EMPTY_HAND: CardsEntry = {
  kind: 'cards',
  numbers: [],
  bonuses: [],
  double: false,
}

export function isFlip7(entry: Entry | undefined): boolean {
  return entry?.kind === 'cards' && entry.numbers.length === FLIP7_COUNT
}

export function scoreEntry(entry: Entry | undefined): number {
  if (!entry || entry.kind === 'bust' || entry.kind === 'absent') return 0
  if (entry.kind === 'manual') return entry.score
  const numbers = sum(entry.numbers) * (entry.double ? 2 : 1)
  return numbers + sum(entry.bonuses) + (isFlip7(entry) ? FLIP7_BONUS : 0)
}

export function scoreFormula(hand: CardsEntry): string {
  const numbers = hand.numbers.join(' + ')
  const grouped = hand.double && hand.numbers.length > 1 ? `(${numbers})` : numbers
  const terms = [
    hand.double && numbers ? `${grouped} × 2` : numbers,
    ...hand.bonuses.map(String),
    isFlip7(hand) ? `${FLIP7_BONUS} (Flip 7)` : '',
  ].filter(Boolean)
  return `${terms.join(' + ') || '0 × 2'} = ${scoreEntry(hand)}`
}

export function heldEntry(entry: Entry | undefined): Entry | undefined {
  return entry?.kind === 'bust' ? entry.previous : entry
}

function handOf(entry: Entry | undefined): CardsEntry {
  const held = heldEntry(entry)
  return held?.kind === 'cards' ? held : EMPTY_HAND
}

function orUndefined(hand: CardsEntry): CardsEntry | undefined {
  const empty = !hand.numbers.length && !hand.bonuses.length && !hand.double
  return empty ? undefined : hand
}

function toggle(list: number[], value: number): number[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value].sort((a, b) => a - b)
}

export function toggleNumber(entry: Entry | undefined, value: number) {
  const hand = handOf(entry)
  if (isFlip7(hand) && !hand.numbers.includes(value)) return hand
  return orUndefined({ ...hand, numbers: toggle(hand.numbers, value) })
}

export function toggleBonus(entry: Entry | undefined, value: number) {
  const hand = handOf(entry)
  return orUndefined({ ...hand, bonuses: toggle(hand.bonuses, value) })
}

export function toggleDouble(entry: Entry | undefined) {
  const hand = handOf(entry)
  return orUndefined({ ...hand, double: !hand.double })
}

export function toggleBust(entry: Entry | undefined): Entry | undefined {
  if (entry?.kind === 'bust') return entry.previous
  if (!entry || entry.kind === 'absent') return { kind: 'bust' }
  return { kind: 'bust', previous: entry }
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0)
}