import { H, W } from './data.js'

/** Shared stage: section tag with live readout, headline, then the SVG. */
export default function Chart({ tag, kicker, title, sub, value, caption, children }) {
  return (
    <figure className="chart">
      <div className="hud">
        <span className="mono accent">{tag}</span>
        <span className="readout">
          <strong>{value}</strong> {caption}
        </span>
      </div>
      <figcaption>
        <p className="mono accent">{kicker}</p>
        <h3>{title}</h3>
        <p className="sub">{sub}</p>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMid" role="img" aria-label={`${title}. ${sub}`}>
        {children}
      </svg>
    </figure>
  )
}
