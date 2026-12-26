import { CREAM, INK, RED } from './deco/colors'
import { CardFrame } from './deco/Frame'

const NUMBERS: { color: string; word: string }[] = [
  { color: '#ec0a7c', word: 'ZÉRO' },
  { color: '#cdb7b0', word: 'UN' },
  { color: '#dfe314', word: 'DEUX' },
  { color: '#ea4256', word: 'TROIS' },
  { color: '#41b4d0', word: 'QUATRE' },
  { color: '#3fae3f', word: 'CINQ' },
  { color: '#b637ab', word: 'SIX' },
  { color: '#f0846f', word: 'SEPT' },
  { color: '#b5dc5a', word: 'HUIT' },
  { color: '#faa019', word: 'NEUF' },
  { color: '#e81f33', word: 'DIX' },
  { color: '#8194ee', word: 'ONZE' },
  { color: '#94747c', word: 'DOUZE' },
]
const ORANGE = '#f9a01b'

type CardButtonProps = {
  pressed: boolean
  disabled?: boolean
  onClick: () => void
}

type NumeralProps = { label: string; y: number; size: number; color: string; gap: string }

function Numeral({ label, y, size, color, gap }: NumeralProps) {
  const text = { fontSize: size, textAnchor: 'middle' as const, strokeLinejoin: 'round' as const }
  return (
    <g transform={`translate(31 ${y}) scale(1 1.14)`} className="font-display">
      <text {...text} fill="none" stroke={INK} strokeWidth={size * 0.15}>{label}</text>
      <text {...text} fill="none" stroke={gap} strokeWidth={size * 0.105}>{label}</text>
      <text {...text} fill={color} stroke={INK} strokeWidth={size * 0.03} paintOrder="stroke">{label}</text>
    </g>
  )
}

const LOBES = 7
const shellPoint = (i: number) => {
  const angle = (-90 + (i * 180) / LOBES) * (Math.PI / 180)
  return `${(12 * Math.cos(angle)).toFixed(2)} ${(12 * Math.sin(angle)).toFixed(2)}`
}
const EDGE = Array.from({ length: LOBES }, (_, i) => `A2.8 2.8 0 0 1 ${shellPoint(i + 1)}`).join('')
const RIBS = Array.from({ length: LOBES - 1 }, (_, i) => `M0 0L${shellPoint(i + 1)}`).join('')

function Shells({ color }: { color: string }) {
  return ['translate(0 33)', 'translate(62 33) scale(-1 1)'].map((transform) => (
    <g key={transform} transform={transform} stroke={INK} strokeWidth={0.8}>
      <path d={`M${shellPoint(0)}${EDGE}L0 0Z`} fill={color} />
      <path d={RIBS} />
    </g>
  ))
}

export function NumberCard({ value, pressed, disabled, onClick }: CardButtonProps & { value: number }) {
  const { color, word } = NUMBERS[value]!
  const paper = pressed ? color : CREAM
  const accent = pressed ? 'white' : color
  return (
    <button
      type="button"
      className="card"
      aria-pressed={pressed}
      aria-label={`Carte ${value}`}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 62 90" width={62} height={90} aria-hidden="true" className="block h-auto w-full">
        <rect width={62} height={90} fill={paper} />
        <g stroke={INK} strokeWidth={0.9}>
          <circle cx={31} cy={0} r={10} fill={accent} />
          <circle cx={31} cy={90} r={10} fill={accent} />
        </g>
        <CardFrame x={5.5} y={5} width={51} height={80} scale={0.32} stroke={0.7} />
        <g stroke={INK} strokeWidth={0.9} fill={CREAM}>
          <circle cx={31} cy={0} r={7} />
          <circle cx={31} cy={90} r={7} />
        </g>
        <Shells color={accent} />
        <Numeral label={String(value)} y={55} size={44} color={accent} gap={paper} />
        <rect x={3.5} y={63} width={55} height={12} fill="white" stroke={INK} strokeWidth={0.9} />
        <text x={31} y={72.2} textAnchor="middle" fontSize={8.2} letterSpacing={0.5} fill={INK} className="font-title">
          {word}
        </text>
      </svg>
    </button>
  )
}

export function BonusCard({ label, name, pressed, disabled, onClick }: CardButtonProps & { label: string; name: string }) {
  return (
    <button
      type="button"
      className="card"
      aria-pressed={pressed}
      aria-label={name}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 62 62" width={62} height={62} aria-hidden="true" className="block h-auto w-full">
        <rect width={62} height={62} fill={pressed ? RED : ORANGE} />
        <CardFrame x={5.5} y={5} width={51} height={52} scale={0.32} stroke={0.7} />
        <Numeral label={label} y={44} size={33} color={pressed ? 'white' : RED} gap={pressed ? RED : '#ffd35c'} />
      </svg>
    </button>
  )
}
