import { scaleLinear, scaleSqrt } from 'd3-scale'
import Chart from '../Chart.jsx'
import { COLOR, KNOWN, ORDER, fade, fmt, groups } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const x = scaleLinear([0, 3000], [140, 690])
const radius = scaleSqrt([0, 3000], [0, 78])
const FIELDS = 12

// Per group: rect x, y, width, height, corner · label x, y, shift % · value x, y, shift % · focus
function bubble(g, i) {
  const r = radius(groups[g].count)
  const cx = 95 + (i % 4) * 190
  const cy = i < 4 ? 100 : 330
  return [cx - r, cy - r, 2 * r, 2 * r, r, cx, cy + r + 20, 50, cx, cy + r + 37, 50, 1]
}

function bar(g, i, step) {
  const y = 6 + i * 53
  const focus = step < 2 || i < 2 ? 1 : 0
  const end = x(groups[g].count)
  return [140, y, end - 140, 34, 4, 130, y + 22, 100, end + 8, y + 22, 0, focus]
}

const shift = (pct) => ({ transformBox: 'fill-box', transform: `translateX(${-pct}%)` })

export default function Causes({ step }) {
  const values = useTween([
    ...ORDER.flatMap((g, i) => (step === 0 ? bubble(g, i) : bar(g, i, step))),
    step === 0 ? 0 : 1,
  ])
  const rows = ORDER.map((g, i) => ({ g, v: values.slice(i * FIELDS, (i + 1) * FIELDS) }))
  const total = sum(rows.map(({ g, v }) => groups[g].count * v[11]))

  return (
    <Chart
      title={step === 0 ? 'Where do the disruptions come from?' : 'Ranked by how often they strike'}
      sub="6,370 disruptions with a known cause · 2025"
      value={fmt(total)}
      caption={`disruptions in focus, ${Math.round((total / KNOWN) * 100)}% of those with a known cause`}
    >
      <g className="axis" opacity={values.at(-1)}>
        {x.ticks(6).map((t) => (
          <g key={t} transform={`translate(${x(t)},0)`}>
            <line y2="428" />
            <text y="448" textAnchor="middle">{fmt(t)}</text>
          </g>
        ))}
      </g>
      {rows.map(({ g, v }) => (
        <g key={g} opacity={fade(v[11])}>
          <rect x={v[0]} y={v[1]} width={v[2]} height={v[3]} rx={v[4]} fill={COLOR[g]} />
          <text className="label" x={v[5]} y={v[6]} style={shift(v[7])}>{g}</text>
          <text x={v[8]} y={v[9]} style={shift(v[10])}>{fmt(groups[g].count)}</text>
        </g>
      ))}
    </Chart>
  )
}
