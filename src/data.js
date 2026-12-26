import data from './story-data.json'
import { sum } from './math.js'

export const { groups, sample, halfHours, stations, outline } = data

/** Cause groups, most frequent first. */
export const ORDER = Object.keys(groups).sort((a, b) => groups[b].count - groups[a].count)
export const KNOWN = sum(ORDER.map((g) => groups[g].count))

export const BLUE = '#003082'
export const YELLOW = '#f2b600'
export const GREY = '#bdbab2'
/** Only the groups the story talks about get a colour; everything else is context. */
export const color = (group) =>
  ({ 'Rolling Stock': BLUE, Infrastructure: '#6b8fc9', Staff: YELLOW, Accidents: '#c6392f' })[group] ?? GREY

// Drawing size, close to its size on screen so 1 unit is about 1 px and text keeps its size.
// shortcut: read once at load, use a resize listener if people rotate phones mid-story
export const MOBILE = matchMedia('(max-width: 980px)').matches
export const W = MOBILE ? 420 : 900
export const H = MOBILE ? 330 : 500

export const fmt = (n) => Math.round(n).toLocaleString('en-US')
export const fmtDuration = (min) => (min >= 60 ? `${+(min / 60).toFixed(1)} h` : `${min} min`)
/** Opacity for a focus weight between 0 (background) and 1 (in focus). */
export const fade = (weight) => 0.2 + 0.8 * weight
