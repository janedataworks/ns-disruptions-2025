import { scaleLog } from 'd3-scale'
import Chart from '../Chart.jsx'
import { COLOR, ORDER, fmt, groups } from '../data.js'
import { fitLine } from '../math.js'
import { useTween } from '../useTween.js'

const { log10 } = Math
const x = scaleLog([40, 4000], [70, 730])
const BOTTOM = 420
const COUNTS = ORDER.map((g) => log10(groups[g].count))

// Both datasets are in hours. Values and axis ends are tweened as log10, the space the line is fitted in.
const MEDIAN = [...ORDER.map((g) => log10(groups[g].median / 60)), log10(0.3), log10(20), 0]
const TOTAL = [...ORDER.map((g) => log10(groups[g].hours)), log10(80), log10(9000), 1]

const LABEL = {
  'Rolling Stock': [0, 26, 'middle'],
  External: [0, 26, 'middle'],
  Logistical: [-15, 5, 'end'],
  'Engineering Work': [15, 5, 'start'],
}

export default function Impact({ step }) {
  const values = useTween(step === 0 ? MEDIAN : TOTAL)
  const hours = values.slice(0, ORDER.length)
  const [low, high, toTotal] = values.slice(ORDER.length)
  const y = scaleLog([10 ** low, 10 ** high], [BOTTOM, 15])
  const fit = fitLine(hours.map((h, i) => [COUNTS[i], h]))
  const ends = [Math.min(...COUNTS), Math.max(...COUNTS)]

  return (
    <Chart
      title={step === 0 ? 'Frequent isn’t the same as severe' : 'Measured in hours lost, Infrastructure takes the lead'}
      sub="One dot per cause group · dashed line = least-squares fit · log scales"
      value={`×${(10 ** fit.slope).toFixed(2)}`}
      caption="hours, along the fitted line, for every 10× more disruptions"
    >
      <g className="axis">
        {y.ticks().filter((t) => /^[13]/.test(t.toExponential())).map((t) => (
          <g key={t} transform={`translate(0,${y(t)})`}>
            <line x1="70" x2="730" />
            <text x="60" y="4" textAnchor="end">{t < 1 ? +t.toFixed(1) : fmt(t)} h</text>
          </g>
        ))}
        {[50, 100, 300, 1000, 3000].map((t) => (
          <text key={t} x={x(t)} y="440" textAnchor="middle">{fmt(t)}</text>
        ))}
        <text x="400" y="462" textAnchor="middle">disruptions in 2025 →</text>
        <text x="78" y="12" opacity={1 - toTotal}>↑ median hours per disruption</text>
        <text x="78" y="12" opacity={toTotal}>↑ total hours lost in 2025</text>
      </g>
      <line
        className="fit"
        x1={x(10 ** ends[0])}
        x2={x(10 ** ends[1])}
        y1={y(10 ** fit.at(ends[0]))}
        y2={y(10 ** fit.at(ends[1]))}
      />
      {ORDER.map((g, i) => {
        const [dx, dy, anchor] = LABEL[g] ?? [0, -17, 'middle']
        return (
          <g key={g} transform={`translate(${x(groups[g].count)},${y(10 ** hours[i])})`}>
            <circle r="10" fill={COLOR[g]} stroke="#fff" strokeWidth="1.5" />
            <text className="label halo" x={dx} y={dy} textAnchor={anchor}>{g}</text>
          </g>
        )
      })}
    </Chart>
  )
}
