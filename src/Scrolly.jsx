import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { MOBILE } from './data.js'

// A step becomes active when it crosses this line: mid-screen, or below the pinned chart on phones.
const LINE = MOBILE ? '-80% 0px -20% 0px' : '-50% 0px -50% 0px'

function Step({ title, body, onEnter }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'end 0.08'] })
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.16, 0.92, 1, 0.92, 0.16])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14])
  return (
    <motion.div ref={ref} className="step" onViewportEnter={onEnter} viewport={{ margin: LINE }}>
      <motion.article className="note" style={MOBILE ? undefined : { opacity, y }}>
        <h3>{title}</h3>
        <p>{body}</p>
      </motion.article>
    </motion.div>
  )
}

/** Pinned chart with the story steps scrolling beside it. */
export default function Scrolly({ chart: SceneChart, steps }) {
  const [active, setActive] = useState(0)
  return (
    <section className="scrolly">
      <div className="split">
        <div className="stage">
          <SceneChart step={active} />
        </div>
        <div className="rail">
          {steps.map((step, i) => (
            <Step key={step.title} {...step} onEnter={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
