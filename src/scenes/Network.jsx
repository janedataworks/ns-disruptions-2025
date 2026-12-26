import { scaleLinear, scaleSqrt } from 'd3-scale'
import Chart from '../Chart.jsx'
import { BLUE, H, MOBILE, W, fade, fmt, outline, stations } from '../data.js'
import { sum } from '../math.js'
import { useTween } from '../useTween.js'

const NODES = Object.entries(stations)
  .map(([name, d]) => ({ name, ...d }))
  .sort((a, b) => b.n - a.n)
const PANE = MOBILE ? W : 540
const radius = scaleSqrt([0, NODES[0].n], [0, MOBILE ? 11 : 17])
const inRandstad = (d) => d.x >= 352 && d.x <= 489 && d.y >= 239 && d.y <= 358
const COMPARED = ['Rotterdam Centraal', 'Groningen']

// Camera: map point at the centre of the pane, and zoom
const COUNTRY = [487, 312, H / 432]
const RANDSTAD = MOBILE ? [408, 299, 2.6] : [416, 299, 3.4]

// name: [side of the dot, shown only when zoomed in]
const LABELS = {
  'Rotterdam Centraal': [-1],
  Groningen: [-1],
  'Amsterdam Centraal': [1],
  'Utrecht Centraal': [1],
  Breda: [-1],
  'Schiphol Airport': [-1, true],
  'Leiden Centraal': [-1, true],
  'Den Haag Centraal': [-1, true],
}

// The ten busiest stations, then Groningen for the last step
const LIST = [...NODES.slice(0, 10), NODES.find((d) => d.name === 'Groningen')].map((d) => NODES.indexOf(d))
const LIST_X = 590
const bar = scaleLinear([0, NODES[0].n], [0, W - LIST_X])
const shade = (d) => (inRandstad(d) ? BLUE : '#8f8c84')

export default function Network({ step }) {
  const values = useTween([
    ...NODES.map((d) => (step === 0 || (step === 1 ? inRandstad(d) : COMPARED.includes(d.name)) ? 1 : 0)),
    ...(step === 1 ? RANDSTAD : COUNTRY),
  ])
  const focus = values.slice(0, NODES.length)
  const [cx, cy, zoom] = values.slice(NODES.length)
  const px = (d) => PANE / 2 + (d.x - cx) * zoom
  const py = (d) => H / 2 + (d.y - cy) * zoom
  const zoomedIn = (zoom - COUNTRY[2]) / (RANDSTAD[2] - COUNTRY[2])

  return (
    <Chart
      tag="IV · Where"
      kicker="Dutch stations with 40+ disruptions"
      title="Half the disruptions, one corner of the country"
      sub="Disruptions involving each station in 2025. On the map, blue dots are in the Randstad, grey dots outside it."
      value={fmt(sum(focus))}
      caption={`of ${NODES.length} stations in focus`}
    >
      <clipPath id="pane"><rect width={PANE} height={H} /></clipPath>
      <g clipPath="url(#pane)">
        <path className="land" d={outline} transform={`translate(${PANE / 2},${H / 2}) scale(${zoom}) translate(${-cx},${-cy})`} />
        {NODES.map((d, i) => (
          <circle key={d.name} cx={px(d)} cy={py(d)} r={radius(d.n)} fill={shade(d)} fillOpacity="0.6" stroke="#fcfcfb" strokeWidth="0.8" opacity={fade(focus[i])}>
            <title>{`${d.name} · ${d.n} disruptions · median ${d.med} min`}</title>
          </circle>
        ))}
        {NODES.map((d, i) => {
          if (!LABELS[d.name]) return null
          const [side, zoomOnly] = LABELS[d.name]
          return (
            <text
              key={d.name}
              className="label halo"
              x={px(d) + side * (radius(d.n) + 5)}
              y={py(d) + 4}
              textAnchor={side < 0 ? 'end' : 'start'}
              opacity={focus[i] * (zoomOnly ? zoomedIn : 1)}
            >
              {d.name.replace(' Centraal', '')} · {d.n}
            </text>
          )
        })}
      </g>
      {!MOBILE && (
        <g transform={`translate(${LIST_X},0)`}>
          <linearGradient id="bar">
            <stop offset="0" stopColor="#a9c1ee" />
            <stop offset="1" stopColor={BLUE} />
          </linearGradient>
          <text className="caps" y="12">Busiest stations</text>
          <line className="separator" x2={W - LIST_X} y1="444" y2="444" />
          {LIST.map((node, i) => {
            const d = NODES[node]
            const last = i === LIST.length - 1
            return (
              <g key={d.name} transform={`translate(0,${42 + i * 41 + (last ? 16 : 0)})`} opacity={fade(focus[node])}>
                <text className="label">{d.name}</text>
                <text className="label" x={W - LIST_X} textAnchor="end">{d.n}</text>
                <rect y="8" width={bar(d.n)} height="7" fill="url(#bar)" />
              </g>
            )
          })}
        </g>
      )}
    </Chart>
  )
}
