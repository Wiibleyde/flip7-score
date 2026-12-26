import {
  BONUS_CARDS,
  NUMBER_CARDS,
  heldEntry,
  isFlip7,
  toggleBonus,
  toggleDouble,
  toggleNumber,
  type Entry,
} from '#/game/scoring'
import { BonusCard, NumberCard } from './Cards'

const MAX_ROUND_SCORE = 171

type Props = {
  entry: Entry | undefined
  onChange: (update: (entry: Entry | undefined) => Entry | undefined) => void
}

export function HandEditor({ entry, onChange }: Props) {
  const held = heldEntry(entry)
  const hand = held?.kind === 'cards' ? held : undefined
  const complete = isFlip7(hand)

  function setManual(raw: string) {
    const digits = raw.replace(/\D/g, '')
    onChange(() =>
      digits
        ? { kind: 'manual', score: Math.min(Number(digits), MAX_ROUND_SCORE) }
        : undefined,
    )
  }

  return (
    <>
      <div role="group" aria-label="Cartes numéro" className="grid grid-cols-5 gap-x-1.5 gap-y-2 sm:grid-cols-7">
        {NUMBER_CARDS.map((value) => {
          const pressed = hand?.numbers.includes(value) ?? false
          return (
            <NumberCard
              key={value}
              value={value}
              pressed={pressed}
              disabled={complete && !pressed}
              onClick={() => onChange((current) => toggleNumber(current, value))}
            />
          )
        })}
      </div>

      <div role="group" aria-label="Cartes bonus" className="mt-3 grid grid-cols-3 gap-1.5 min-[372px]:grid-cols-6 sm:grid-cols-7">
        {BONUS_CARDS.map((value) => (
          <BonusCard
            key={value}
            label={`+${value}`}
            name={`Bonus plus ${value}`}
            pressed={hand?.bonuses.includes(value) ?? false}
            onClick={() => onChange((current) => toggleBonus(current, value))}
          />
        ))}
        <BonusCard
          label="×2"
          name="Bonus fois 2"
          pressed={hand?.double ?? false}
          onClick={() => onChange(toggleDouble)}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <label htmlFor="manual" className="font-bold">Ou entre le score directement</label>
        <input
          id="manual"
          className="field max-w-24 shrink-0 text-center"
          inputMode="numeric"
          autoComplete="off"
          value={held?.kind === 'manual' ? held.score : ''}
          onChange={(event) => setManual(event.target.value)}
        />
      </div>
    </>
  )
}