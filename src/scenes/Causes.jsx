import Chart from '../Chart.jsx'
import { H, KNOWN, MOBILE, ORDER, W, color, fade, fmt, groups } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const UNIT = 10 // disruptions per dot
const PITCH = MOBILE ? 5.1 : 11.4
const NUMBER = MOBILE ? 20 : 34
const LEFT = MOBILE ? 104 : 200
const DOTS = ORDER.flatMap((g, group) =>
  Array.from({ length: Math.round(groups[g].count / UNIT) }, (_, i) => ({ group, i })),
)

// Same dots, two layouts: eight blocks, then ranked rows five dots deep.
const block = (group) => [(group % 4) * (W / 4), group < 4 ? 0 : H * 0.62]
const row = (group) => [0, group * (H / 8)]
const blockDot = ({ group, i }) => {
  const [x, y] = block(group)
  return [x + PITCH * ((i % 18) + 0.5), y + NUMBER * 1.7 + PITCH * (Math.floor(i / 18) + 0.5)]
}
const rowDot = ({ group, i }) => [
  LEFT + PITCH * (Math.floor(i / 5) + 0.5),
  row(group)[1] + PITCH * ((i % 5) + 0.5),
]
const BLOCKS = [...ORDER.flatMap((_, i) => block(i)), ...DOTS.flatMap(blockDot)]
const ROWS = [...ORDER.flatMap((_, i) => row(i)), ...DOTS.flatMap(rowDot)]

export default function Causes({ step }) {
  const values = useTween([
    ...ORDER.map((_, i) => (step < 2 || i < 2 ? 1 : 0)),
    ...(step === 0 ? BLOCKS : ROWS),
  ])
  const focus = values.slice(0, 8)
  const xy = (i) => [values[8 + 2 * i], values[9 + 2 * i]]
  const total = sum(focus.map((w, i) => w * groups[ORDER[i]].count))

  return (
    <Chart
      tag="I · Why"
      kicker="Eight cause groups"
      title={step === 0 ? 'Where do the disruptions come from?' : 'Ranked by how often they strike'}
      sub={`${fmt(KNOWN)} disruptions with a known cause, 2025. One dot is about ${UNIT} disruptions.`}
      value={fmt(total)}
      caption={`in focus · ${Math.round((total / KNOWN) * 100)}%`}
    >
      {DOTS.map(({ group }, i) => {
        const [x, y] = xy(8 + i)
        return (
          <circle key={i} cx={x} cy={y} r={PITCH * 0.39} fill={color(ORDER[group])} opacity={fade(focus[group])} />
        )
      })}
      {ORDER.map((g, i) => {
        const [x, y] = xy(i)
        return (
          <g key={g} transform={`translate(${x},${y})`} opacity={fade(focus[i])}>
            <text className="number" y={NUMBER * 0.8} style={{ fontSize: NUMBER }}>{fmt(groups[g].count)}</text>
            <text className="caps" y={NUMBER * 0.8 + (MOBILE ? 11 : 17)}>{g}</text>
          </g>
        )
      })}
    </Chart>
  )
}
