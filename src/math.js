export const sum = (values) => values.reduce((a, b) => a + b, 0)

export const mix = (from, to, t) => from.map((v, i) => v + (to[i] - v) * t)

/** Beeswarm: gives each x the free y nearest to 0, with dots at least `gap` apart. Keeps input order. */
export function swarm(xs, gap) {
  const ys = []
  const placed = []
  for (const i of xs.map((_, i) => i).sort((a, b) => xs[a] - xs[b])) {
    const near = placed.filter((j) => xs[i] - xs[j] < gap)
    const free = (y) => near.every((j) => Math.hypot(xs[i] - xs[j], y - ys[j]) >= gap - 1e-6)
    const touching = near.flatMap((j) => {
      const dy = Math.sqrt(gap ** 2 - (xs[i] - xs[j]) ** 2)
      return [ys[j] - dy, ys[j] + dy]
    })
    ys[i] = [0, ...touching].sort((a, b) => Math.abs(a) - Math.abs(b)).find(free)
    placed.push(i)
  }
  return ys
}
