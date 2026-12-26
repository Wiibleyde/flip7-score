const INK = '#26176b'
const PAPER = '#fbf3e2'

const NUMBERS: { color: string; word: string }[] = [
  { color: '#e6007e', word: 'ZÉRO' },
  { color: '#cbb5ae', word: 'UN' },
  { color: '#e3e51a', word: 'DEUX' },
  { color: '#e5404f', word: 'TROIS' },
  { color: '#4bb8cf', word: 'QUATRE' },
  { color: '#4cb648', word: 'CINQ' },
  { color: '#b53aa6', word: 'SIX' },
  { color: '#ea8270', word: 'SEPT' },
  { color: '#b9d968', word: 'HUIT' },
  { color: '#f9a11b', word: 'NEUF' },
  { color: '#e3202f', word: 'DIX' },
  { color: '#8093e6', word: 'ONZE' },
  { color: '#94757c', word: 'DOUZE' },
]

type CardButtonProps = {
  pressed: boolean
  disabled?: boolean
  onClick: () => void
}

function Digits({ label, color, y, size }: { label: string; color: string; y: number; size: number }) {
  const text = {
    x: 31,
    y,
    fontSize: size,
    textAnchor: 'middle' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <g className="font-display">
      <text {...text} fill="none" stroke={INK} strokeWidth={size * 0.11}>{label}</text>
      <text {...text} fill="none" stroke="#ffe98a" strokeWidth={size * 0.07}>{label}</text>
      <text {...text} fill={color} stroke={INK} strokeWidth={size * 0.028} paintOrder="stroke">
        {label}
      </text>
    </g>
  )
}

function SideFan({ color, side }: { color: string; side: 'left' | 'right' }) {
  const cx = side === 'left' ? 0 : 62
  return (
    <g fill={color} stroke={INK} strokeWidth={0.8}>
      <circle cx={cx} cy={32} r={10} />
      {[-60, -36, -12, 12, 36, 60].map((degrees) => {
        const angle = (degrees * Math.PI) / 180
        const reach = side === 'left' ? 10 : -10
        return (
          <line
            key={degrees}
            x1={cx}
            y1={32}
            x2={(cx + Math.cos(angle) * reach).toFixed(2)}
            y2={(32 + Math.sin(angle) * 10).toFixed(2)}
          />
        )
      })}
    </g>
  )
}

function Check() {
  return (
    <g>
      <circle cx={52} cy={10} r={7.5} fill={INK} />
      <path d="M48.5 10.2l2.5 2.5 4.5-5" fill="none" stroke="white" strokeWidth={2} />
    </g>
  )
}

export function NumberCard({ value, pressed, disabled, onClick }: CardButtonProps & { value: number }) {
  const { color, word } = NUMBERS[value]!
  return (
    <button
      type="button"
      className="card"
      aria-pressed={pressed}
      aria-label={`Carte ${value}`}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 62 88" width={62} height={88} aria-hidden="true" className="block h-auto w-full">
        <rect width={62} height={88} fill={pressed ? color : PAPER} />
        <path
          d="M12 5h38v3h5v72h-5v3H12v-3H7V8h5z"
          fill={PAPER}
          stroke={INK}
          strokeWidth={2.6}
        />
        <path d="M12 5h38v3h5v72h-5v3H12v-3H7V8h5z" fill="none" stroke="#f5cf2b" strokeWidth={1.4} />
        <SideFan color={color} side="left" />
        <SideFan color={color} side="right" />
        <Digits label={String(value)} color={color} y={54} size={50} />
        <rect x={3} y={63} width={56} height={13} fill="white" stroke={INK} strokeWidth={0.8} />
        <text x={31} y={73} textAnchor="middle" fontSize={11} letterSpacing={0.8} fill={INK} className="font-display">
          {word}
        </text>
        {pressed && <Check />}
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
      <svg viewBox="0 0 62 66" width={62} height={66} aria-hidden="true" className="block h-auto w-full">
        <rect width={62} height={66} fill={pressed ? '#e8442e' : '#fdb913'} />
        <path d="M12 5h38v3h5v50h-5v3H12v-3H7V8h5z" fill="#fdc94a" stroke={INK} strokeWidth={2.6} />
        <path d="M12 5h38v3h5v50h-5v3H12v-3H7V8h5z" fill="none" stroke="#ffe617" strokeWidth={1.4} />
        <Digits label={label} color="#e8442e" y={47} size={38} />
        {pressed && <Check />}
      </svg>
    </button>
  )
}