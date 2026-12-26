import { scaleSqrt } from 'd3-scale'
import Chart from '../Chart.jsx'
import { fade, fmt, lines, outline, stations } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const NODES = Object.entries(stations).map(([name, d]) => ({ name, ...d }))
const radius = scaleSqrt([0, 907], [0, 10])
const inRandstad = (d) => d.x >= 352 && d.x <= 489 && d.y >= 239 && d.y <= 358
const COMPARED = ['Rotterdam Centraal', 'Groningen']

// Camera: map x, map y at the centre of the stage, and zoom
const COUNTRY = [487, 312, 1.08]
const RANDSTAD = [420, 298, 3.3]

// name: [dx, anchor, shown only when zoomed in]
const LABELS = {
  'Rotterdam Centraal': [-13, 'end'],
  Groningen: [9, 'start'],
  'Amsterdam Centraal': [10, 'start'],
  'Utrecht Centraal': [10, 'start'],
  'Eindhoven Centraal': [9, 'start'],
  Maastricht: [9, 'start'],
  'Schiphol Airport': [-13, 'end', true],
  'Leiden Centraal': [-10, 'end', true],
  'Den Haag Centraal': [-10, 'end', true],
}

export default function Network({ step }) {
  const values = useTween([
    ...NODES.map((d) => (step === 0 || (step === 1 ? inRandstad(d) : COMPARED.includes(d.name)) ? 1 : 0)),
    ...(step === 1 ? RANDSTAD : COUNTRY),
  ])
  const focus = values.slice(0, NODES.length)
  const [cx, cy, zoom] = values.slice(NODES.length)
  const px = (d) => 380 + (d.x - cx) * zoom
  const py = (d) => 235 + (d.y - cy) * zoom
  const zoomedIn = (zoom - COUNTRY[2]) / (RANDSTAD[2] - COUNTRY[2])

  return (
    <Chart
      title="Half the country’s disruptions happen in one corner of it"
      sub="Stations with 40+ disruptions in 2025 · dot area = disruptions at that station"
      value={fmt(sum(focus))}
      caption={`stations in focus, of ${NODES.length}`}
    >
      <path
        className="land"
        d={outline}
        transform={`translate(380,235) scale(${zoom}) translate(${-cx},${-cy})`}
      />
      {lines.map(({ a, b }) => (
        <line
          key={a + b}
          className="rail"
          x1={px(stations[a])}
          y1={py(stations[a])}
          x2={px(stations[b])}
          y2={py(stations[b])}
        />
      ))}
      {NODES.map((d, i) => (
        <circle
          key={d.name}
          cx={px(d)}
          cy={py(d)}
          r={radius(d.n)}
          fill={COMPARED.includes(d.name) ? '#FFC917' : '#003082'}
          stroke="#fff"
          opacity={fade(focus[i]) * 0.9}
        >
          <title>{`${d.name} · ${d.n} disruptions · median ${d.med} min`}</title>
        </circle>
      ))}
      {NODES.map((d, i) => {
        if (!LABELS[d.name]) return null
        const [dx, anchor, zoomOnly] = LABELS[d.name]
        return (
          <text
            key={d.name}
            className="label halo"
            x={px(d) + dx}
            y={py(d) + 4}
            textAnchor={anchor}
            opacity={focus[i] * (zoomOnly ? zoomedIn : 1)}
          >
            {d.name} · {d.n}
          </text>
        )
      })}
    </Chart>
  )
}
