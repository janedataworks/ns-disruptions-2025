import { scaleLinear } from 'd3-scale'
import Chart from '../Chart.jsx'
import { BLUE, GREY, H, MOBILE, W, YELLOW, fade, fmt, halfHours } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const TOTAL = sum(halfHours)
const PEAK = halfHours.indexOf(Math.max(...halfHours))
// NS peak windows as half-hour buckets
const WINDOWS = [
  { name: 'Morning peak', hours: '06:30–09:00', from: 13, to: 18 },
  { name: 'Evening peak', hours: '16:00–18:30', from: 32, to: 37 },
]
const inPeak = (i) => WINDOWS.some((w) => i >= w.from && i < w.to)

const BOTTOM = H - 26
const TOP = MOBILE ? 44 : 60
const x = scaleLinear([0, 48], [MOBILE ? 24 : 34, W])
const y = scaleLinear([0, 200], [BOTTOM, TOP])
const time = (i) => `${String(Math.floor(i / 2) % 24).padStart(2, '0')}:${i % 2 ? '30' : '00'}`

export default function Hours({ step }) {
  const values = useTween([
    ...halfHours.map((_, i) => (step === 0 || (step === 1 ? inPeak(i) : i === PEAK) ? 1 : 0)),
    step === 2 ? 1 : 0,
  ])
  const total = sum(halfHours.map((n, i) => n * values[i]))
  const single = values.at(-1)

  return (
    <Chart
      tag="III · When"
      kicker="Half-hour by half-hour"
      title="Disruptions pile up when the trains are full"
      sub="Weekday disruptions by start time, 2025. Shaded bands are the NS peak windows."
      value={fmt(total)}
      caption={`in focus · ${((total / TOTAL) * 100).toFixed(1)}% of weekday disruptions`}
    >
      {WINDOWS.map((w) => (
        <g key={w.name}>
          <rect className="band" x={x(w.from)} y="0" width={x(w.to) - x(w.from)} height={BOTTOM} />
          <text className="caps accent" x={x(w.from) + 6} y={MOBILE ? 11 : 16}>{MOBILE ? w.name.split(' ')[0] : w.name}</text>
          <text className="small" x={x(w.from) + 6} y={MOBILE ? 23 : 32}>{MOBILE ? 'peak' : w.hours}</text>
        </g>
      ))}
      <g className="axis">
        {[0, 50, 100, 150, 200].map((t) => (
          <g key={t} transform={`translate(0,${y(t)})`}>
            <line x1={x(0)} x2={W} />
            <text x={x(0) - 6} y="4" textAnchor="end">{t}</text>
          </g>
        ))}
        {[0, 6, 12, 18, 24].map((h) => (
          <text key={h} x={x(h * 2)} y={H - 6} textAnchor={h === 24 ? 'end' : h ? 'middle' : 'start'}>
            {h === 24 ? '24:00' : time(h * 2)}
          </text>
        ))}
      </g>
      {halfHours.map((n, i) => (
        <rect
          key={i}
          x={x(i) + 1}
          y={y(n)}
          width={x(1) - x(0) - 2}
          height={BOTTOM - y(n)}
          fill={inPeak(i) ? BLUE : GREY}
          opacity={fade(values[i])}
        >
          <title>{`${time(i)}–${time(i + 1)} · ${n} weekday disruptions`}</title>
        </rect>
      ))}
      <g opacity={single}>
        <rect x={x(PEAK) + 1} y={y(halfHours[PEAK])} width={x(1) - x(0) - 2} height={BOTTOM - y(halfHours[PEAK])} fill={YELLOW} />
        <text className="number halo" x={x(18) + 10} y={y(170)} style={{ fontSize: MOBILE ? 26 : 44 }}>{halfHours[PEAK]}</text>
        <text className="label halo" x={x(18) + 10} y={y(170) + (MOBILE ? 14 : 20)}>between 07:30 and 08:00</text>
        <path className="leader" d={`M${x(18) + 6},${y(170) - 8} H${x(PEAK + 1) + 2}`} />
      </g>
    </Chart>
  )
}
