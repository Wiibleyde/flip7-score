import { INK, YELLOW, YELLOW_DARK } from './colors'

function Corner({ scale, stroke }: { scale: number; stroke: number }) {
  return (
    <g transform={`scale(${scale})`} stroke={INK} strokeWidth={stroke / scale} strokeLinejoin="round">
      <path d="M20 0h8v20h-8z" fill={YELLOW_DARK} />
      <path d="M0 12h28v8H0z" fill={YELLOW} />
      <path d="M20 12h8v8zM0 12l8 8H0z" fill={YELLOW_DARK} />
      <path d="M20 0h8v8z" fill={YELLOW} />
    </g>
  )
}

type FrameProps = { x: number; y: number; width: number; height: number; scale: number; stroke: number }

export function CardFrame({ x, y, width, height, scale, stroke }: FrameProps) {
  const thick = 8 * scale
  const dx = 28 * scale
  const dy = 20 * scale
  return (
    <g transform={`translate(${x} ${y})`}>
      <g fill={YELLOW} stroke={INK} strokeWidth={stroke}>
        <rect x={dx} width={width - 2 * dx} height={thick} />
        <rect x={dx} y={height - thick} width={width - 2 * dx} height={thick} />
        <rect y={dy} width={thick} height={height - 2 * dy} />
        <rect x={width - thick} y={dy} width={thick} height={height - 2 * dy} />
      </g>
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([right, bottom]) => (
        <g
          key={`${right}${bottom}`}
          transform={`translate(${right! * width} ${bottom! * height}) scale(${right ? -1 : 1} ${bottom ? -1 : 1})`}
        >
          <Corner scale={scale} stroke={stroke} />
        </g>
      ))}
    </g>
  )
}

const CORNERS = [
  'top-0 left-0',
  'top-0 right-0 -scale-x-100',
  'bottom-0 left-0 -scale-y-100',
  'right-0 bottom-0 -scale-100',
]

export function PageFrame() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-1.5">
      <div className="frame-bar inset-x-7 top-0 h-2" />
      <div className="frame-bar inset-x-7 bottom-0 h-2" />
      <div className="frame-bar inset-y-5 left-0 w-2" />
      <div className="frame-bar inset-y-5 right-0 w-2" />
      {CORNERS.map((position) => (
        <svg key={position} width={28} height={20} className={`absolute overflow-visible ${position}`}>
          <Corner scale={1} stroke={1.6} />
        </svg>
      ))}
    </div>
  )
}