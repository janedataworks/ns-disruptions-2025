export const sum = (values) => values.reduce((a, b) => a + b, 0)

export const mix = (from, to, t) => from.map((v, i) => v + (to[i] - v) * t)

/** Least-squares line through [x, y] points. */
export function fitLine(points) {
  const mx = sum(points.map((p) => p[0])) / points.length
  const my = sum(points.map((p) => p[1])) / points.length
  const slope =
    sum(points.map(([x, y]) => (x - mx) * (y - my))) / sum(points.map(([x]) => (x - mx) ** 2))
  return { slope, at: (x) => my + slope * (x - mx) }
}
