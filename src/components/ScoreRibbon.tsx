import { standings, type Game, type Standing } from '#/game/game'
import { scoreEntry } from '#/game/scoring'
import { INK, SEA, TAN, YELLOW } from './deco/colors'

const WIDTH = 350
const LARGE = { face: 68, slope: 30, step: 104, name: 22, nameY: 34, detail: 15, detailY: 54, total: 58 }
const COMPACT = { face: 58, slope: 20, step: 82, name: 18, nameY: 28, detail: 13.5, detailY: 45, total: 46 }

function detail({ player, rank }: Standing, game: Game): string {
  if (rank === null) return 'a quitté la partie'
  const last = game.rounds.at(-1)?.[player.id]
  if (!last) return ''
  const place = rank === 1 ? '1er' : `${rank}e`
  if (last.kind === 'absent') return `${place}, vient d'arriver`
  return `${place}, dernière manche : ${last.kind === 'bust' ? 'sauté' : scoreEntry(last)}`
}

type Props = { game: Game; onSelect: (playerId: string) => void }

export function ScoreRibbon({ game, onSelect }: Props) {
  const rows = standings(game).sort(
    (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity),
  )
  const size = rows.length > 5 ? COMPACT : LARGE
  const { face, slope, step } = size
  const height = (rows.length - 1) * step + slope + face
  const angle = -Math.atan(slope / WIDTH) * (180 / Math.PI)
  const started = game.rounds.length > 0

  return (
    <div className="relative -mx-3 max-w-md min-[360px]:-mx-3.5 sm:mx-auto">
      <svg
        viewBox={`-2 -2 ${WIDTH + 4} ${height + 4}`}
        width={WIDTH + 4}
        height={height + 4}
        aria-hidden="true"
        className="block h-auto w-full"
        strokeLinejoin="round"
      >
        {rows.slice(1).map((row, i) => (
          <path
            key={row.player.id}
            d={`M${WIDTH} ${i * step}v${face}L0 ${(i + 1) * step + slope + face}v${-face}Z`}
            fill={TAN}
            stroke={INK}
            strokeWidth={2.2}
          />
        ))}
        {rows.map((row, i) => {
          const { name } = row.player
          const leads = started && row.rank === 1
          return (
            <g key={row.player.id} transform={`translate(0 ${i * step})`}>
              <path
                d={`M0 ${slope}L${WIDTH} 0v${face}L0 ${slope + face}Z`}
                fill={leads ? YELLOW : 'white'}
                stroke={INK}
                strokeWidth={2.5}
              />
              <path
                d={`M0 ${slope + 6}L${WIDTH} 6M0 ${slope + face - 6}L${WIDTH} ${face - 6}`}
                stroke={leads ? INK : SEA}
                strokeWidth={2}
              />
              <g transform={`translate(0 ${slope}) rotate(${angle})`} fill={INK}>
                <text
                  x={18}
                  y={size.nameY}
                  fontSize={Math.min(size.name, 260 / name.length)}
                  stroke={INK}
                  strokeWidth="0.13em"
                  className="outlined"
                  style={{ fill: leads ? 'white' : TAN }}
                >
                  {name}
                </text>
                <text x={18} y={size.detailY} fontSize={size.detail} fontWeight={700}>{detail(row, game)}</text>
                <text x={WIDTH - 50} y={size.detailY + 1} fontSize={size.total} textAnchor="middle" className="font-display">
                  {row.total}
                </text>
              </g>
            </g>
          )
        })}
      </svg>
      <ol>
        {rows.map((row, i) => (
          <li key={row.player.id}>
            <button
              type="button"
              className="group absolute inset-x-0"
              style={{
                top: `${((i * step) / height) * 100}%`,
                height: `${((slope + face) / height) * 100}%`,
              }}
              aria-label={`${row.player.name}, ${row.total} points${started ? `, ${detail(row, game)}` : ''}. Voir ses manches`}
              onClick={() => onSelect(row.player.id)}
            >
              <span
                className="block size-full group-hover:bg-ink/10 group-active:bg-ink/20"
                style={{
                  clipPath: `polygon(0 ${(slope / (slope + face)) * 100}%, 100% 0, 100% ${(face / (slope + face)) * 100}%, 0 100%)`,
                }}
              />
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}