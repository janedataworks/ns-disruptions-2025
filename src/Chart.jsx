/** Shared stage: title, live readout, then the SVG. */
export default function Chart({ title, sub, value, caption, height = 470, children }) {
  return (
    <figure className="chart">
      <figcaption>
        <div>
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <p className="readout">
          <strong>{value}</strong> {caption}
        </p>
      </figcaption>
      <svg viewBox={`0 0 760 ${height}`} role="img" aria-label={`${title}. ${sub}`}>
        {children}
      </svg>
    </figure>
  )
}
