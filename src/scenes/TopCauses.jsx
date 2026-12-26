import Chart from '../Chart.jsx'
import { GREY, H, MOBILE, ORDER, W, color, fade, fmt, groups } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const share = (g) => groups[g].topSubN / groups[g].count
const SORTED = [...ORDER].sort((a, b) => share(b) - share(a))
const FOCUS = [SORTED, ['Rolling Stock'], ['Rolling Stock', 'Accidents']]
const CELL = MOBILE ? 8.2 : 17
const NUMBER = MOBILE ? 20 : 32
const HEAD = MOBILE ? 14 : 24 // group name bar on top of each grid
const GRID = HEAD + (MOBILE ? 2 : 4)
const FOOT = GRID + 10 * CELL

// [filled squares and group bar, group name, cause text], dark enough to read on their background
const palette = (g) =>
  ({
    Staff: [color(g), '#0e0e0e', '#8a6400'],
    Infrastructure: ['#4a73b5', '#fff', '#3a62a3'],
  })[g] ?? (color(g) === GREY ? ['#77756e', '#fff', '#5c5a55'] : [color(g), '#fff', color(g)])

const wrap = (name) => {
  const words = name.split(' ')
  const cut = name.length > 18 ? Math.floor(words.length / 2) : words.length
  return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')]
}

export default function TopCauses({ step }) {
  const focus = useTween(SORTED.map((g) => (FOCUS[step].includes(g) ? 1 : 0)))
  const top = sum(SORTED.map((g, i) => groups[g].topSubN * focus[i]))
  const all = sum(SORTED.map((g, i) => groups[g].count * focus[i]))

  return (
    <Chart
      tag="V · What breaks"
      kicker="Inside each label"
      title="How much of each group is one single cause?"
      sub="Bar on top = cause group. Filled squares and the % below = its most common recorded cause."
      value={`${Math.round((top / all) * 100)}%`}
      caption={`of ${fmt(all)} in focus`}
    >
      {SORTED.map((g, i) => {
        const filled = Math.round(share(g) * 100)
        const [fill, onFill, ink] = palette(g)
        return (
          <g key={g} transform={`translate(${(i % 4) * (W / 4)},${i < 4 ? 0 : H / 2 + 6})`} opacity={fade(focus[i])}>
            <rect width={10 * CELL - 1.5} height={HEAD} fill={fill} />
            <text className="caps group" x={MOBILE ? 4 : 8} y={HEAD / 2 + (MOBILE ? 3 : 4)} style={{ fill: onFill }}>{g}</text>
            {Array.from({ length: 100 }, (_, c) => (
              <rect
                key={c}
                x={(c % 10) * CELL}
                y={GRID + Math.floor(c / 10) * CELL}
                width={CELL - 1.5}
                height={CELL - 1.5}
                fill={c < filled ? fill : '#e3e1dc'}
              />
            ))}
            <text className="number" y={FOOT + NUMBER * 0.85} style={{ fontSize: NUMBER, fill: ink }}>{filled}%</text>
            {wrap(groups[g].topSub).map((line, l) => (
              <text
                key={l}
                className="label"
                x={MOBILE ? 0 : 58}
                y={FOOT + (MOBILE ? 28 + l * 11 : 14 + l * 15)}
                style={{ fill: ink }}
              >
                {line}
              </text>
            ))}
          </g>
        )
      })}
    </Chart>
  )
}
