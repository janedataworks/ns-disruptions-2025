# 6,674 Delays — What Really Stops the Dutch Railway

A scroll story about every NS train disruption of 2025: why, how long, when and where.

```sh
npm install
npm run dev     # local server
npm test        # line fit + the numbers quoted in the story
npm run build   # static site in dist/
```

## How it works

- **D3** (`d3-scale`, `d3-shape`) does the maths only: scales, arcs, ribbons.
- **React** draws the SVG.
- **Motion** animates. [`useTween`](src/useTween.js) glides the *data values*, not the pixels, and re-renders on every frame. Totals, percentages and the fitted line are recomputed from those same values, so the text and the chart always agree.

| Path | Contents |
| --- | --- |
| `src/story-data.json` | Aggregated data behind every chart |
| `src/App.jsx`, `src/steps.jsx` | The story text |
| `src/Scrolly.jsx` | Pinned chart with scrolling steps |
| `src/scenes/` | One chart per scene |

## Data

[Rijden de Treinen open data](https://www.rijdendetreinen.nl/en/open-data/disruptions), CC-BY 4.0.
