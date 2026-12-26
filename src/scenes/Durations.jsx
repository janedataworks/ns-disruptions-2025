import { scaleSymlog } from 'd3-scale'
import { memo } from 'react'
import Chart from '../Chart.jsx'
import { H, MOBILE, ORDER, W, color, fade, fmt, fmtDuration, groups, sample } from '../data.js'
import { sum, swarm } from '../math.js'
import { useTween } from '../useTween.js'

// Log-like, but it still has a place for disruptions that lasted 0 minutes
const x = scaleSymlog([0, 2880], [MOBILE ? 108 : 170, W - 10]).constant(15).clamp(true)
const TOP = 26
const TICKS = MOBILE ? [0, 60, 240, 1440] : [0, 15, 30, 60, 120, 240, 480, 1440]
const FOCUS = [ORDER, ['Rolling Stock'], ['Staff'], ['Rolling Stock', 'Staff']]
const RULE = [480, 60, 240, 240] // the threshold each step talks about, in minutes

const MEMBERS = ORDER.map((g) => sample.filter((d) => d[0] === g))

/** Packs every row, shrinking the dots until all rows fit the stage. */
function pack(r) {
  let y = TOP
  const rows = MEMBERS.map((members) => {
    const xs = members.map((d, i) => x(d[2] + ((i * 0.618) % 1) - 0.5)) // spread within the recorded minute
    const ys = swarm(xs, 2 * r + 0.4)
    const half = Math.max(MOBILE ? 14 : 20, Math.max(...ys.map(Math.abs)) + r + 4)
    y += 2 * half
    return { xs, ys, half, y: y - half }
  })
  return y > H - 4 && r > 0.8 ? pack(r - 0.1) : { rows, r, bottom: y }
}
const { rows, r, bottom } = pack(3.6)

const Dots = memo(function Dots({ index }) {
  const { xs, ys } = rows[index]
  return MEMBERS[index].map(([group, , minutes, date, time, cause, line], i) => (
    <circle key={i} cx={xs[i]} cy={ys[i]} r={r} fill={color(group)}>
      <title>{`${date} ${time} · ${fmtDuration(minutes)} · ${cause}${line ? ` · ${line}` : ''}`}</title>
    </circle>
  ))
})

export default function Durations({ step }) {
  const values = useTween([
    ...ORDER.map((g) => (FOCUS[step].includes(g) ? 1 : 0)),
    Math.log(RULE[step]),
    step === 3 ? 0 : 1, // the last step compares medians, no threshold
  ])
  const rule = x(Math.exp(values.at(-2)))

  return (
    <Chart
      tag="II · How long"
      kicker="Every dot is one disruption"
      title="How long did each disruption last?"
      sub="Stretched time scale, so short disruptions stay readable. Black tick = group median."
      value={fmt(sum(values.slice(0, 8).map((w, i) => w * MEMBERS[i].length)))}
      caption={`of ${fmt(sample.length)} sampled dots`}
    >
      <g className="axis">
        {TICKS.map((t) => (
          <g key={t} transform={`translate(${x(t)},0)`}>
            <line y1={TOP - 6} y2={bottom} />
            <text y="12" textAnchor="middle">{fmtDuration(t)}</text>
          </g>
        ))}
      </g>
      {ORDER.map((g, i) => {
        const median = x(groups[g].median)
        return (
          <g key={g} transform={`translate(0,${rows[i].y})`}>
            <line className="separator" x2={W} y1={rows[i].half} y2={rows[i].half} />
            <g opacity={fade(values[i])}>
              <text className="label" y="-1">{g}</text>
              <text className="small" y={MOBILE ? 10 : 14}>{MOBILE ? '' : `${fmt(groups[g].count)}× · `}median {fmtDuration(groups[g].median)}</text>
              <Dots index={i} />
              <line className="median" x1={median} x2={median} y1={-rows[i].half + 3} y2={rows[i].half - 3} />
            </g>
          </g>
        )
      })}
      <line className="rule" opacity={values.at(-1)} x1={rule} x2={rule} y1={TOP - 6} y2={bottom} />
    </Chart>
  )
}
