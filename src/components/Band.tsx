const FAN = ['#86d0ec', '#e5404f', '#8093e6', '#ffe617', '#e6007e', '#ffffff', '#b9d968']

function Outlined({ children, x, size }: { children: string; x: number; size: number }) {
  const text = { x, y: 74, fontSize: size, strokeLinejoin: 'round' as const }
  return (
    <>
      <text {...text} fill="none" stroke="#26176b" strokeWidth={13}>{children}</text>
      <text {...text} fill="none" stroke="#e8442e" strokeWidth={7}>{children}</text>
      <text {...text} fill="#ffe617" stroke="#26176b" strokeWidth={2.5} paintOrder="stroke">
        {children}
      </text>
    </>
  )
}

export function Wordmark() {
  return (
    <div className="band mt-9 mb-9">
      <h1 className="sr-only">Flip 7, feuille de score</h1>
      <svg
        viewBox="0 -30 260 114"
        width={260}
        height={114}
        aria-hidden="true"
        className="mx-auto -mt-9 block h-auto w-60 overflow-visible font-display"
      >
        <clipPath id="fan">
          <rect x={0} y={-60} width={260} height={67} />
        </clipPath>
        <g clipPath="url(#fan)">
          {FAN.map((color, i) => (
            <rect
              key={color}
              x={100}
              y={-28}
              width={34}
              height={60}
              rx={5}
              fill={color}
              stroke="#26176b"
              strokeWidth={2.5}
              transform={`rotate(${-66 + i * 19} 117 42)`}
            />
          ))}
        </g>
        <Outlined x={34} size={76}>FLIP</Outlined>
        <Outlined x={172} size={104}>7</Outlined>
      </svg>
    </div>
  )
}

export function PageTitle({ children }: { children: string }) {
  return (
    <div className="band my-5 py-3">
      <h1 className="text-center font-display text-4xl leading-none">{children}</h1>
    </div>
  )
}