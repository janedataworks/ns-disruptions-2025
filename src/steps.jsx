export const causes = [
  {
    title: 'Eight reasons a train stops',
    body: 'Every disruption in 2025 with a determined cause belongs to one of these eight groups. Each keeps its colour for the rest of this story.',
  },
  {
    title: 'Now line them up',
    body: <>Sorted by <strong>how often</strong> each one happened.</>,
  },
  {
    title: 'Two groups, seven in ten trains',
    body: <>Rolling Stock. Infrastructure. Together these two account for <strong>71% of all disruptions with a known cause</strong> — roughly <strong>7 out of every 10</strong> times a train was stopped.</>,
  },
  {
    title: 'And these are the fixable ones',
    body: <>This isn’t weather, and it isn’t accidents beyond anyone’s control. These are <strong>technical failures inside the system</strong> — trains and track owned by NS and ProRail. In principle, they can be engineered away.</>,
  },
]

export const durations = [
  {
    title: 'Two very different shapes',
    body: 'Rolling Stock and Infrastructure crowd the first hour. Staff and Logistical stretch furthest right, deep into the 8-hour-plus lane.',
  },
  {
    title: 'Rolling Stock: a tight clump',
    body: <>Almost the whole group lands under an hour — <strong>76% cleared within 60 minutes</strong>. This is what a system that recovers looks like.</>,
  },
  {
    title: 'Staff: barely a clump at all',
    body: <>Thin, scattered, and stacked against the 8-hour wall. <strong>88% run past four hours.</strong> The median hides this; the dots don’t.</>,
  },
]

// Copy adapted from charts 01 and 02 of the original notebook.
export const impact = [
  {
    title: 'Frequent isn’t the same as severe',
    body: <>Rolling Stock: 2,951 incidents, but a median of <strong>only 29 minutes</strong>. Staff: 201 incidents all year, but a median of <strong>12.4 hours each</strong>.</>,
  },
  {
    title: 'Count the hours instead',
    body: <>Frequency × duration flips the ranking. Infrastructure takes the lead with fewer events but slower fixes — and Staff jumps to <strong>third on only 201 events</strong>.</>,
  },
]

export const clock = [
  {
    title: 'The day has a shape',
    body: 'Nights are almost silent. From 05:00 the count climbs steeply, then holds a long plateau until it fades after 21:00.',
  },
  {
    title: 'The peak windows',
    body: <>NS defines the peak as <strong>06:30–09:00</strong> and <strong>16:00–18:30</strong>. That is 25 of 120 weekday hours — <strong>21% of the time</strong> — but it carries <strong>32% of all weekday disruptions</strong>. A disruption is 1.8× more likely per hour in the peak.</>,
  },
  {
    title: '07:30 — the worst half-hour',
    body: <><strong>198 disruptions</strong> began between 07:30 and 08:00, the single busiest slot of the week — inside the exact window when the most people are on board.</>,
  },
]

export const network = [
  {
    title: 'The whole network, one year',
    body: 'Every station with 40+ disruptions, plotted where it actually stands. Bubble size = how often that station was involved. Overlap is the point: the busiest corridor is a solid mass.',
  },
  {
    title: 'It clusters in the Randstad',
    body: <>The Amsterdam–Utrecht–Rotterdam–Den Haag belt holds <strong>42% of the stations</strong> but is touched by <strong>54% of every disruption</strong> in 2025.</>,
  },
  {
    title: 'One station, ten times Groningen',
    body: <><strong>Rotterdam Centraal</strong> alone recorded <strong>907 disruptions</strong> in 2025 — more than ten times Groningen’s <strong>84</strong>, despite serving a fraction of the country.</>,
  },
]

export const subCauses = [
  {
    title: 'Every known disruption, traced to its root',
    body: <>All <strong>6,370</strong> disruptions with a determined cause flow through here — down to the exact words NS recorded.</>,
  },
  {
    title: 'Rolling Stock is one problem',
    body: <><strong>2,424 of 2,951</strong> — 82% — flow into a single ribbon: <em>broken down train</em>. Not a mix of faults. One fault, 2,424 times.</>,
  },
  {
    title: 'And it isn’t the only one',
    body: <>Accidents run the same way: <strong>91% collisions</strong>. “Fix Rolling Stock” really means “stop trains breaking down” — a far more concrete thing to own.</>,
  },
]
