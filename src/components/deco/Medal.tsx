import { INK, RED } from './colors'

export type MedalContent = { label: string; value: string }

export function Medal({ content }: { content?: MedalContent }) {
  return (
    <svg
      viewBox="0 0 128 64"
      width={128}
      height={64}
      aria-hidden="true"
      className="absolute top-0 left-1/2 -translate-x-1/2"
    >
      <circle cx={64} cy={0} r={62} fill={RED} stroke={INK} strokeWidth={2.5} />
      <circle cx={64} cy={0} r={44} fill="white" stroke={INK} strokeWidth={2.5} />
      {content && (
        <>
          <path id="medal-arc" d="M7 0A57 57 0 0 0 121 0" fill="none" />
          <text fill="white" fontSize={14} fontWeight={700} letterSpacing={1.6} textAnchor="middle">
            <textPath href="#medal-arc" startOffset="50%">{content.label.toUpperCase()}</textPath>
          </text>
          <text
            x={64}
            y={35}
            fill={INK}
            fontSize={content.value.length > 3 ? 32 : 42}
            textAnchor="middle"
            className="font-display"
          >
            {content.value}
          </text>
        </>
      )}
    </svg>
  )
}

export function BottomMedal() {
  return (
    <svg
      viewBox="0 0 128 64"
      width={128}
      height={64}
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 -translate-x-1/2"
    >
      <circle cx={64} cy={64} r={62} fill={RED} stroke={INK} strokeWidth={2.5} />
      <circle cx={64} cy={64} r={44} fill="white" stroke={INK} strokeWidth={2.5} />
    </svg>
  )
}
