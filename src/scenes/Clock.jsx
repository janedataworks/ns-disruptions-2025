import { scaleLinear } from 'd3-scale'
import { arc } from 'd3-shape'
import Chart from '../Chart.jsx'
import { fade, fmt, halfHours } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const TOTAL = sum(halfHours)
const PEAK = halfHours.indexOf(Math.max(...halfHours))
// NS peak windows as half-hour buckets: 06:30–09:00 and 16:00–18:30
const morning = (i) => i >= 13 && i <= 17
const evening = (i) => i >= 32 && i <= 36
const color = (i) => (morning(i) ? '#003082' : evening(i) ? '#4A77C4' : '#C3D0E6')

const angle = scaleLinear([0, 48], [0, 2 * Math.PI])
const radius = scaleLinear([0, halfHours[PEAK]], [70, 195])
const wedge = arc()
  .innerRadius(70)
  .outerRadius((i) => radius(halfHours[i]))
  .startAngle((i) => angle(i))
  .endAngle((i) => angle(i + 1))
  .padAngle(0.015)

const time = (i) => `${String(Math.floor(i / 2) % 24).padStart(2, '0')}:${i % 2 ? '30' : '00'}`

export default function Clock({ step }) {
  const focus = useTween(
    halfHours.map((_, i) => (step === 0 || (step === 1 ? morning(i) || evening(i) : i === PEAK) ? 1 : 0)),
  )
  const total = sum(focus.map((w, i) => w * halfHours[i]))

  return (
    <Chart
      title="Disruptions pile up exactly when the trains are full"
      sub="Weekday disruptions per half-hour of the day, 2025"
      value={fmt(total)}
      caption={`disruptions in focus, ${((total / TOTAL) * 100).toFixed(1)}% of all weekday disruptions`}
    >
      <g transform="translate(380,235)">
        {halfHours.map((n, i) => (
          <path key={i} d={wedge(i)} fill={step === 2 && i === PEAK ? '#FFC917' : color(i)} opacity={fade(focus[i])}>
            <title>{`${time(i)}–${time(i + 1)} · ${n} weekday disruptions`}</title>
          </path>
        ))}
        <g className="axis">
          {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => (
            <text
              key={h}
              x={215 * Math.sin(angle(h * 2))}
              y={4 - 215 * Math.cos(angle(h * 2))}
              textAnchor="middle"
            >
              {time(h * 2)}
            </text>
          ))}
        </g>
      </g>
      <text className="label" x="630" y="320" style={{ fill: '#003082' }}>Morning peak</text>
      <text x="630" y="338">06:30 – 09:00</text>
      <text className="label" x="130" y="280" textAnchor="end" style={{ fill: '#3C66B0' }}>Evening peak</text>
      <text x="130" y="298" textAnchor="end">16:00 – 18:30</text>
    </Chart>
  )
}
