import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fitLine, mix, sum } from './math.js'

const data = JSON.parse(readFileSync(new URL('./story-data.json', import.meta.url)))
const { groups, halfHours, stations } = data
const pct = (a, b) => Math.round((a / b) * 100)

test('fitLine recovers a known line and refits halfway between two datasets', () => {
  const a = [0, 1, 2]
  const b = [4, 3, 2]
  const fit = (ys) => fitLine(ys.map((y, x) => [x, y]))
  assert.equal(fit(a).slope, 1)
  assert.equal(fit(b).at(3), 1)
  assert.equal(fit(mix(a, b, 0.5)).slope, 0)
})

test('numbers quoted in the story match the data', () => {
  const known = sum(Object.values(groups).map((g) => g.count))
  assert.equal(known, 6370)
  assert.equal(pct(groups['Rolling Stock'].count + groups.Infrastructure.count, known), 71)
  assert.equal(pct(groups['Rolling Stock'].topSubN, groups['Rolling Stock'].count), 82)
  assert.equal(pct(groups.Accidents.topSubN, groups.Accidents.count), 91)
  assert.equal(pct(sum(halfHours.slice(13, 18)) + sum(halfHours.slice(32, 37)), sum(halfHours)), 32)
  assert.equal(Math.max(...halfHours), halfHours[15])
  assert.equal(halfHours[15], 198)
  assert.equal(stations['Rotterdam Centraal'].n, 907)
  assert.equal(stations.Groningen.n, 84)
  const byHours = Object.keys(groups).sort((a, b) => groups[b].hours - groups[a].hours)
  assert.deepEqual(byHours.slice(0, 3), ['Infrastructure', 'Rolling Stock', 'Staff'])
})
