import { scaleLinear } from 'd3-scale'
import { memo } from 'react'
import Chart from '../Chart.jsx'
import { COLOR, ORDER, fade, fmt, fmtDuration, groups, sample } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const CAP = 480
const LONG = 652 // centre of the "8 h +" lane
const x = scaleLinear([0, CAP], [140, 610])
const rowY = (i) => 26 + i * 53
const FOCUS = [null, 'Rolling Stock', 'Staff']

// Dots stack outwards from the row centre; anything past 8 h is packed into its own lane.
const DOTS = ORDER.map((group) => {
  const rows = sample.filter((d) => d[0] === group)
  const long = rows.filter((d) => d[1] >= CAP)
  const stack = {}
  const short = rows
    .filter((d) => d[1] < CAP)
    .map((d) => {
      const cx = Math.round(x(d[1]))
      const n = (stack[cx] = (stack[cx] ?? 0) + 1)
      return { d, cx, dy: (n % 2 ? 1 : -1) * Math.floor(n / 2) * 2.3 }
    })
  const lanes = Math.ceil(long.length / 11)
  return [
    ...short,
    ...long.map((d, i) => ({
      d,
      cx: LONG + ((i % 11) - 5) * 4.4,
      dy: (Math.floor(i / 11) - (lanes - 1) / 2) * 4.4,
    })),
  ]
})

const Dots = memo(function Dots({ index }) {
  return DOTS[index].map(({ d: [group, , minutes, date, time, cause, line], cx, dy }, i) => (
    <circle key={i} cx={cx} cy={dy} r="2.3" fill={COLOR[group]} fillOpacity="0.75">
      <title>{`${date} ${time} · ${fmtDuration(minutes)} · ${cause}${line ? ` · ${line}` : ''}`}</title>
    </circle>
  ))
})

export default function Durations({ step }) {
  const focus = useTween(ORDER.map((g) => (step === 0 || g === FOCUS[step] ? 1 : 0)))

  return (
    <Chart
      title="How long did each disruption last?"
      sub="Each dot is one 2025 disruption · black tick = group median"
      value={fmt(sum(focus.map((w, i) => w * DOTS[i].length)))}
      caption={`dots in focus, from a sample of ${fmt(sample.length)} disruptions`}
    >
      <g className="axis">
        {[0, 120, 240, 360, 480].map((t) => (
          <g key={t} transform={`translate(${x(t)},0)`}>
            <line y2="428" />
            <text y="448" textAnchor="middle">{t / 60} h</text>
          </g>
        ))}
        <text x={LONG} y="448" textAnchor="middle">8 h +</text>
        <text x="755" y="448" textAnchor="end">median</text>
      </g>
      {ORDER.map((g, i) => {
        const median = groups[g].median
        const mx = median < CAP ? x(median) : LONG
        return (
          <g key={g} transform={`translate(0,${rowY(i)})`} opacity={fade(focus[i])}>
            <text className="label" x="126" y="4" textAnchor="end">{g}</text>
            <Dots index={i} />
            <line className="median" x1={mx} x2={mx} y1="-21" y2="21" />
            <text x="755" y="4" textAnchor="end">{fmtDuration(median)}</text>
          </g>
        )
      })}
    </Chart>
  )
}
