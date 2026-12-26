import { MotionConfig, motion, useScroll } from 'motion/react'
import Scrolly from './Scrolly.jsx'
import Causes from './scenes/Causes.jsx'
import Durations from './scenes/Durations.jsx'
import Hours from './scenes/Hours.jsx'
import Network from './scenes/Network.jsx'
import TopCauses from './scenes/TopCauses.jsx'
import * as steps from './steps.jsx'

const SOURCE = 'https://www.rijdendetreinen.nl/en/open-data/disruptions'

/** Station clock stopped at 07:23, the moment the story opens. */
function StationClock() {
  return (
    <svg className="clock" viewBox="-100 -100 200 200" role="img" aria-label="Station clock showing 07:23">
      <circle r="95" fill="#fff" stroke="#003082" strokeWidth="9" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} y1="-82" y2={i % 3 ? -70 : -62} stroke="#0e0e0e" strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />
      ))}
      <line y1="12" y2="-46" stroke="#0e0e0e" strokeWidth="9" transform="rotate(221.5)" />
      <line y1="14" y2="-72" stroke="#0e0e0e" strokeWidth="6" transform="rotate(138)" />
      <circle r="8" fill="#ffc917" stroke="#0e0e0e" strokeWidth="3" />
    </svg>
  )
}

function Chapter({ id, tag, title, children }) {
  return (
    <section className="chapter" id={id}>
      <p className="mono accent">{tag}</p>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <header className="topbar">
        <span className="mono">NS disruptions · 2025</span>
        <nav className="mono" aria-label="Sections">
          <a href="#why">Why</a>
          <a href="#how-long">How long</a>
          <a href="#when">When</a>
          <a href="#where">Where</a>
          <a href="#what-breaks">What breaks</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="hero-top">
            <div>
              <p className="mono accent">6,674 delays</p>
              <h1>
                What really stops the <em>Dutch railway?</em>
              </h1>
            </div>
            <StationClock />
          </div>
          <div className="hero-grid">
            <p className="byline">
              <strong>By Jane Pham</strong>
              Data: <a href={SOURCE}>Rijden de Treinen</a>
            </p>
            <div className="lede">
              <p>
                <strong>07:23, Monday morning. The train stops.</strong> No announcement at first. Just a
                train, standing still between stations. Then the screen flickers:{' '}
                <em>“Disruption — rolling stock incident.”</em>
              </p>
              <p>
                In 2025 this scene played out <strong>6,674 times</strong> across the NS network — roughly 18
                times a day, weekends included. A further <strong>304</strong> disruptions whose cause was
                still under technical investigation (“Unknown”) sit outside the groups ahead; the other{' '}
                <strong>6,370</strong> are what the rest of this story is built on. The real question isn’t{' '}
                <em>how many</em>. It’s <em>why, when, and where</em>.
              </p>
            </div>
          </div>
        </section>
        <div id="why">
          <Scrolly chart={Causes} steps={steps.causes} />
        </div>

        <Chapter id="how-long" tag="II · How long" title="But how long does each one actually last?">
          <p>
            A cause isn’t one number — it’s a spread. Plot every real disruption as its own dot, sorted by
            cause, and the shape of each group tells its own story.
          </p>
        </Chapter>
        <Scrolly chart={Durations} steps={steps.durations} />

        <Chapter id="when" tag="III · When" title="Remember the opening scene — 07:23, Monday morning?">
          <p>
            That timestamp wasn’t an accident. Disruptions follow the clock, and they cluster exactly when
            you can least afford them.
          </p>
        </Chapter>
        <Scrolly chart={Hours} steps={steps.hours} />

        <Chapter id="where" tag="IV · Where" title="We know what, how long, and when. But where?">
          <p>Plot every station where it actually stands, and the answer is hard to miss.</p>
        </Chapter>
        <Scrolly chart={Network} steps={steps.network} />

        <Chapter id="what-breaks" tag="V · What breaks" title="One question left: what actually breaks?">
          <p>
            “Rolling Stock” and “Accidents” are labels, not causes. Open them up and each turns out to be,
            overwhelmingly, a single thing repeating itself.
          </p>
        </Chapter>
        <Scrolly chart={TopCauses} steps={steps.topCauses} />

        <Chapter tag="The verdict" title="No villain. Just a huge system — with three different problems.">
          <p>
            Rolling Stock proves the network heals fast. Infrastructure quietly steals the most hours. And
            Staff shows how a single human event can outweigh months of technical failure.
          </p>
          <p>
            <strong>If you could fix only one first — which would it be?</strong>
          </p>
        </Chapter>
      </main>
      <footer className="colophon">
        <p className="mono">Method</p>
        <div>
          <p>
            Data: <a href={SOURCE}>Rijden de Treinen open data</a>, all 6,676 NS-communicated disruptions of
            2025 (CC-BY 4.0); 2 records dropped for missing duration, leaving 6,674. Cause groups follow the
            Rijden de Treinen classification; every cause label is the one NS itself communicated to
            travellers, not an independent finding. The one-dot-per-disruption chart plots a random sample,
            stratified by cause group.
          </p>
          <p>
            Chart ideas borrowed from: unit blocks in{' '}
            <a href="https://www.visualcinnamon.com/portfolio/adyen-report-2019/">Shareholder Report</a> by
            Nadieh Bremer (<a href="https://www.dataviz-inspiration.com/waffle">gallery</a>); beeswarm rows in{' '}
            <a href="https://www.economist.com/interactive/business/2025/06/16/corporate-culture">What our analysis of 900 firms shows</a>{' '}
            by The Economist (<a href="https://www.dataviz-inspiration.com/bubble">gallery</a>); one accent over
            muted bars in{' '}
            <a href="https://ourworldindata.org/how-much-energy-do-data-centers-and-artificial-intelligence-use">5% of US electricity</a>{' '}
            by Our World in Data (<a href="https://www.dataviz-inspiration.com/barplot">gallery</a>);
            translucent bubbles in{' '}
            <a href="https://www.visualcinnamon.com/portfolio/bussed-out/">Bussed out</a> by Nadieh Bremer (
            <a href="https://www.dataviz-inspiration.com/bubbleMap">gallery</a>); 100-square grids in{' '}
            <a href="https://www.wsj.com/articles/covid-19-vaccinations-rise-as-delta-variant-spreads-pfizer-receives-full-fda-approval-11629905741">Vaccine and FDA approval</a>{' '}
            by The Wall Street Journal (<a href="https://www.dataviz-inspiration.com/waffle">gallery</a>).
            References found via <a href="https://www.dataviz-inspiration.com">dataviz-inspiration.com</a>{' '}
            (Yan Holtz, CC BY 4.0). Layout inspired by{' '}
            <a href="https://jokasan.github.io/nobel_peace_prize/">Who Gets to Be a Peacemaker?</a> by Nils
            Indreiten.
          </p>
        </div>
      </footer>
    </MotionConfig>
  )
}
