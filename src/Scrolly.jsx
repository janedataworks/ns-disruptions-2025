import { motion } from 'motion/react'
import { useState } from 'react'

// A step becomes active when it crosses this line: mid-screen, or below the pinned chart on phones.
const LINE = matchMedia('(max-width: 860px)').matches ? '-78% 0px -22% 0px' : '-50% 0px -50% 0px'

/** Pinned chart with the story steps scrolling beside it. */
export default function Scrolly({ chart: SceneChart, steps }) {
  const [active, setActive] = useState(0)
  return (
    <section className="scrolly">
      <div className="stage">
        <SceneChart step={active} />
      </div>
      <div className="steps">
        {steps.map(({ title, body }, i) => (
          <motion.article
            key={title}
            className="step"
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: LINE }}
            animate={{ opacity: i === active ? 1 : 0.35 }}
          >
            <h3>{title}</h3>
            <p>{body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
