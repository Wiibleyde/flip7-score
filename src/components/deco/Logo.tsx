import { INK, RED, SEA, YELLOW } from './colors'

export function Logo() {
  return (
    <div className="mx-auto mb-6 max-w-80 text-center">
      <h1>
        <span className="sr-only">Calculateur de points pour Flip 7</span>
        <svg viewBox="0 0 320 172" width={320} height={172} aria-hidden="true" className="block h-auto w-full overflow-visible">
          <g transform="rotate(-5 160 86)" strokeLinejoin="round">
            <path d="M2 12H242V88H2L20 50Z" fill="white" stroke={INK} strokeWidth={3} />
            <path d="M13 19H242M13 81H242" stroke={SEA} strokeWidth={2} />
            <g fill={INK} textAnchor="middle" className="font-title">
              <text x={134} y={46} fontSize={25} textLength={196} lengthAdjust="spacingAndGlyphs">CALCULATEUR</text>
              <text x={134} y={72} fontSize={25} textLength={150} lengthAdjust="spacingAndGlyphs">DE POINTS</text>
            </g>
            <path d="M242 12L318 88V170L280 150L242 170Z" fill={RED} stroke={INK} strokeWidth={3} />
            <path d="M249 29L311 91V158L280 142L249 158Z" fill="none" stroke={YELLOW} strokeWidth={2} />
            <path
              d="M259 92h42v13h-42zM259 115h42v13h-42z"
              fill="white"
              stroke={INK}
              strokeWidth={2.5}
            />
          </g>
        </svg>
      </h1>
      <p aria-hidden="true" className="mt-2 text-xl font-bold">pour le jeu de cartes Flip 7</p>
    </div>
  )
}