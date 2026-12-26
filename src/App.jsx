import { MotionConfig } from 'motion/react'
import Scrolly from './Scrolly.jsx'
import Causes from './scenes/Causes.jsx'
import Clock from './scenes/Clock.jsx'
import Durations from './scenes/Durations.jsx'
import Impact from './scenes/Impact.jsx'
import Network from './scenes/Network.jsx'
import SubCauses from './scenes/SubCauses.jsx'
import * as steps from './steps.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <section className="prose">
          <h1>07:23, Monday morning. The train stops.</h1>
          <p>
            No announcement at first. Just a train, standing still between stations. Then the screen
            flickers: <em>“Disruption — rolling stock incident.”</em>
          </p>
          <p>
            In 2025 this scene played out <strong>6,674 times</strong> across the NS network — roughly 18
            times a day, weekends included. A further <strong>304</strong> disruptions whose cause was
            still under technical investigation (“Unknown”) sit outside the groups ahead; the other{' '}
            <strong>6,370</strong> are what the rest of this story is built on. The real question isn’t{' '}
            <em>how many</em>. It’s <em>why, when, and where</em>.
          </p>
        </section>
        <Scrolly chart={Causes} steps={steps.causes} />

        <section className="prose">
          <p className="lead">But how long does each one actually last?</p>
          <p>
            A cause isn’t one number — it’s a spread. Plot every real disruption as its own dot, sorted by
            cause, and the shape of each group tells its own story.
          </p>
        </section>
        <Scrolly chart={Durations} steps={steps.durations} />
        <Scrolly chart={Impact} steps={steps.impact} />

        <section className="prose">
          <p className="lead">Remember the opening scene — 07:23, Monday morning?</p>
          <p>
            That timestamp wasn’t an accident. Disruptions follow the clock, and they cluster exactly when
            you can least afford them.
          </p>
        </section>
        <Scrolly chart={Clock} steps={steps.clock} />

        <section className="prose">
          <p className="lead">We know what, how long, and when. But where?</p>
          <p>Plot every station where it actually stands, and the answer is hard to miss.</p>
        </section>
        <Scrolly chart={Network} steps={steps.network} />

        <section className="prose">
          <p className="lead">One question left: what actually breaks?</p>
          <p>
            “Rolling Stock” and “Accidents” are labels, not causes. Open them up and each turns out to be,
            overwhelmingly, a single thing repeating itself.
          </p>
        </section>
        <Scrolly chart={SubCauses} steps={steps.subCauses} />

        <section className="outro">
          <h2>No villain. Just a huge system — with three different problems.</h2>
          <p>
            Rolling Stock proves the network heals fast. Infrastructure quietly steals the most hours. And
            Staff shows how a single human event can outweigh months of technical failure.
          </p>
          <p>
            <strong>If you could fix only one first — which would it be?</strong>
          </p>
          <p className="method">
            <strong>Method.</strong> Data:{' '}
            <a href="https://www.rijdendetreinen.nl/en/open-data/disruptions">Rijden de Treinen open data</a>,
            all 6,676 NS-communicated disruptions of 2025 (CC-BY 4.0); 2 records dropped for missing
            duration, leaving 6,674. Cause groups follow the Rijden de Treinen classification; every cause
            label is the one NS itself communicated to travellers, not an independent finding. The
            one-dot-per-disruption chart plots a random sample, stratified by cause group. Built by Jane
            Pham.
          </p>
        </section>
      </main>
    </MotionConfig>
  )
}
