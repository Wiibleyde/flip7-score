import { outcome, progression, type Game } from '#/game/game'

const COLORS = [
  '#e3202f', '#4bb8cf', '#4cb648', '#b53aa6', '#f9a11b', '#8093e6',
  '#e6007e', '#94757c', '#e3e51a', '#ea8270', '#b9d968', '#cbb5ae',
]
const INK = '#26176b'
const WIDTH = 344
const LEFT = 32
const TOP = 14
const LABEL_GAP = 15

const shorten = (name: string) => (name.length > 12 ? `${name.slice(0, 11)}…` : name)

function spread(positions: number[], bottom: number): number[] {
  const order = positions.map((_, i) => i).sort((a, b) => positions[a]! - positions[b]!)
  const placed = [...positions]
  order.forEach((item, i) => {
    const above = order[i - 1]
    if (above !== undefined) placed[item] = Math.max(placed[item]!, placed[above]! + LABEL_GAP)
  })
  let limit = bottom
  for (const item of order.reverse()) {
    placed[item] = Math.min(placed[item]!, limit)
    limit = placed[item]! - LABEL_GAP
  }
  return placed
}

export function ScoreChart({ game }: { game: Game }) {
  const lines = progression(game)
  const result = outcome(game)
  const winnerId = result.status === 'won' ? result.winner.id : undefined
  const rounds = game.rounds.length

  const plotHeight = Math.max(200, lines.length * LABEL_GAP)
  const bottom = TOP + plotHeight
  const longest = Math.max(...lines.map((line) => shorten(line.player.name).length))
  const right = WIDTH - 18 - longest * 7
  const max = Math.max(game.target, ...lines.flatMap((l) => l.points.map((pt) => pt.total)))
  const x = (round: number) => LEFT + (round / rounds) * (right - LEFT)
  const y = (total: number) => bottom - (total / max) * plotHeight

  const labels = spread(lines.map((line) => y(line.points.at(-1)!.total)), bottom)
  const step = Math.ceil(rounds / 8)
  const ticks = Array.from({ length: rounds }, (_, i) => i + 1).filter((n) => n % step === 0)

  const drawn = lines
    .map((line, i) => ({
      ...line,
      color: COLORS[i % COLORS.length]!,
      labelY: labels[i]!,
      wins: line.player.id === winnerId,
      path: line.points.map((pt) => `${x(pt.round).toFixed(1)},${y(pt.total).toFixed(1)}`).join(' '),
    }))
    .sort((a, b) => Number(a.wins) - Number(b.wins))

  return (
    <section className="ribbon mt-5">
      <div className="p-3">
        <h2 className="text-center font-display text-3xl leading-none">Les scores manche par manche</h2>
        <svg
          viewBox={`0 0 ${WIDTH} ${bottom + 38}`}
          width={WIDTH}
          height={bottom + 38}
          role="img"
          aria-label="Courbe du total de chaque joueur après chaque manche. Les scores de chaque manche sont dans le tableau."
          className="mx-auto mt-3 block h-auto w-full max-w-lg"
          fontSize={13}
          fill={INK}
        >
          <line x1={LEFT} x2={right} y1={bottom} y2={bottom} stroke={INK} strokeWidth={2} />
          <line x1={LEFT} x2={right} y1={y(game.target)} y2={y(game.target)} stroke={INK} strokeDasharray="5 4" />
          <text x={LEFT - 5} y={y(game.target) + 4} textAnchor="end">{game.target}</text>
          <text x={LEFT - 5} y={bottom + 4} textAnchor="end">0</text>
          {ticks.map((n) => (
            <text key={n} x={x(n)} y={bottom + 17} textAnchor="middle">{n}</text>
          ))}
          <text x={(LEFT + right) / 2} y={bottom + 33} textAnchor="middle">Manche</text>

          {drawn.map(({ player, points, color, labelY, wins, path }) => {
            const end = points.at(-1)!
            return (
              <g key={player.id} strokeLinejoin="round" strokeLinecap="round">
                <polyline points={path} fill="none" stroke={INK} strokeWidth={wins ? 8 : 4.5} />
                <polyline points={path} fill="none" stroke={color} strokeWidth={wins ? 5 : 2.5} />
                <line x1={x(end.round)} y1={y(end.total)} x2={right + 9} y2={labelY} stroke={INK} strokeWidth={0.8} />
                <circle cx={x(end.round)} cy={y(end.total)} r={wins ? 5.5 : 4} fill={color} stroke={INK} strokeWidth={1.5} />
                <text x={right + 12} y={labelY + 4} fontWeight={wins ? 700 : 500}>{shorten(player.name)}</text>
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
