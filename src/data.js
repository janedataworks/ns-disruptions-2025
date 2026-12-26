import data from './story-data.json'
import { sum } from './math.js'

export const { groups, subCauses, sample, halfHours, stations, lines, outline } = data

/** Cause groups, most frequent first. */
export const ORDER = Object.keys(groups).sort((a, b) => groups[b].count - groups[a].count)
export const KNOWN = sum(ORDER.map((g) => groups[g].count))

export const COLOR = {
  'Rolling Stock': '#5578A3',
  Infrastructure: '#93B0D6',
  External: '#C8D8EC',
  Accidents: '#DB8F86',
  Staff: '#F0C878',
  'Engineering Work': '#ABA0D6',
  Logistical: '#8FC7B3',
  Weather: '#F0BC8C',
}

export const fmt = (n) => Math.round(n).toLocaleString('en-US')
export const fmtDuration = (min) => (min >= 60 ? `${+(min / 60).toFixed(1)} h` : `${min} min`)
/** Opacity for a focus weight between 0 (background) and 1 (in focus). */
export const fade = (weight) => 0.13 + 0.87 * weight
