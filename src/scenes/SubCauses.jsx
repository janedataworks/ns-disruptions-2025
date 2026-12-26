import { area, curveBumpX } from 'd3-shape'
import Chart from '../Chart.jsx'
import { COLOR, KNOWN, ORDER, fade, fmt, groups, subCauses } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const GAP = 10
const LEFT = 150
const RIGHT = 500
const SCALE = (450 - GAP * (ORDER.length - 1)) / KNOWN
const FOCUS = [ORDER, ['Rolling Stock'], ['Rolling Stock', 'Accidents']]
const ribbon = area().x((p) => p[0]).y0((p) => p[1]).y1((p) => p[2]).curve(curveBumpX)

let left = 5
let right = 5
const FLOWS = ORDER.map((group) => {
  const y = left
  const height = groups[group].count * SCALE
  left += height + GAP
  let from = y
  const subs = Object.entries(subCauses[group])
    .slice(0, 3)
    .map(([name, n]) => {
      const h = n * SCALE
      const flow = { name, n, y: right, h, d: ribbon([[LEFT, from, from + h], [RIGHT, right, right + h]]) }
      from += h
      right += Math.max(h, 13) + 5
      return flow
    })
  return { group, y, height, subs }
})

export default function SubCauses({ step }) {
  const focus = useTween(ORDER.map((g) => (FOCUS[step].includes(g) ? 1 : 0)))
  const top = sum(ORDER.map((g, i) => groups[g].topSubN * focus[i]))
  const all = sum(ORDER.map((g, i) => groups[g].count * focus[i]))

  return (
    <Chart
      title="What each label actually contains"
      sub="Cause group → its three most common recorded sub-causes"
      value={`${Math.round((top / all) * 100)}%`}
      caption="of the disruptions in focus come from their group’s single biggest sub-cause"
      height={Math.ceil(right)}
    >
      {FLOWS.map(({ group, y, height, subs }, i) => (
        <g key={group} opacity={fade(focus[i])} fill={COLOR[group]}>
          <rect x={LEFT - 12} y={y} width="12" height={height} />
          <text className="label" x={LEFT - 20} y={y + height / 2 + 4} textAnchor="end">{group}</text>
          {subs.map((s) => (
            <g key={s.name}>
              <path d={s.d} fillOpacity="0.45" />
              <rect x={RIGHT} y={s.y} width="10" height={s.h} />
              <text x={RIGHT + 18} y={s.y + s.h / 2 + 4}>{s.name} · {fmt(s.n)}</text>
            </g>
          ))}
        </g>
      ))}
    </Chart>
  )
}
