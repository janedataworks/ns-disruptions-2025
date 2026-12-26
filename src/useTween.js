import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { mix } from './math.js'

/**
 * Glides an array of numbers to `target` and re-renders on every frame, so whatever
 * a chart derives from them (positions, fitted lines, totals) matches what is drawn.
 */
export function useTween(target) {
  const [values, setValues] = useState(target)
  const current = useRef(target)
  const reduced = useReducedMotion()
  const key = target.join()

  useEffect(() => {
    const to = key.split(',').map(Number)
    const from = current.current
    const show = (v) => setValues((current.current = v))
    if (reduced) return show(to)
    const controls = animate(0, 1, {
      duration: 0.9,
      ease: 'easeInOut',
      onUpdate: (t) => show(mix(from, to, t)),
    })
    return () => controls.stop()
  }, [key, reduced])

  return values
}
