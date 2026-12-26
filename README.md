# 6,674 Delays — What Really Stops the Dutch Railway

A scroll story about every NS train disruption of 2025: why, how long, when and where.

**Live:** https://janedataworks.github.io/ns-disruptions-2025/

```sh
npm install
npm run dev     # local server
npm test        # beeswarm + the numbers quoted in the story
npm run build   # static site in dist/
```

## Architecture

![Architecture: open data is cleaned in Excel, analysed in Python and saved as story-data.json. A React app turns it into five scroll-driven scenes, and GitHub Actions tests, builds and publishes them to GitHub Pages.](docs/architecture.svg)

Data preparation happens once, offline. This repo holds its result, `src/story-data.json`, and everything after it.

## How it works

- **D3** (`d3-scale`) does the maths only: scales; the beeswarm lives in [`src/math.js`](src/math.js).
- **React** draws the SVG.
- **Motion** animates. [`useTween`](src/useTween.js) glides the *data values*, not the pixels, and re-renders on every frame. Totals and percentages are recomputed from those same values, so the text and the chart always agree.

| Path | Contents |
| --- | --- |
| `src/story-data.json` | Aggregated data behind every chart |
| `src/App.jsx`, `src/steps.jsx` | The story text |
| `src/Scrolly.jsx` | Pinned chart with scrolling steps |
| `src/scenes/` | One chart per scene |

## Data

[Rijden de Treinen open data](https://www.rijdendetreinen.nl/en/open-data/disruptions), CC-BY 4.0.
