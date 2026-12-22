# Are there more earthquakes than usual?


Interactive web page that compares M6+ earthquakes over the last year (or the last 30 days) with the full record since 1976, using the live USGS ComCat catalog. The interface is in Spanish.

**Site:** https://acarrerac.github.io/terremotos/

## What it does

- Gives a verdict on a five-level scale (much quieter, quieter, about average, busy, unusually busy) based on the 5th, 25th, 75th and 95th percentiles of the historical windows.
- 365-day and 30-day views, with a date picker going back to 1977.
- M6+ and M7+ charts, with or without aftershocks (Zaliapin and Ben-Zion declustering).
- Hovering over a point in the 30-day chart shows the magnitude, whether it is a mainshock or an aftershock, the place and the date.
- Updates itself: the visitor's browser queries the USGS directly and refreshes every 5 minutes.

## How it works

1. The browser downloads the USGS M6+ catalog since 1976 and the feed of the last day.
2. It counts the earthquakes in the chosen window (365 or 30 days) and in every equivalent window of the past.
3. It sorts those counts, computes the 5th, 25th, 75th and 95th percentiles and places the current count in one of five levels.
4. With "mainshocks only", it separates aftershocks with the Zaliapin and Ben-Zion method before drawing the charts.

Full details in [`docs/METHODOLOGY.md`](docs/METHODOLOGY.md).

## How it is built

A single static page with no server, no dependencies and no keys.

| File or folder | What it is for |
|---|---|
| `index.html` | The whole page: styles, logic and charts (SVG) |
| `docs/METHODOLOGY.md` | Full method and limitations |
| `tests/check.js` | Check of syntax, element ids and USGS endpoints |
| `.github/workflows/tests.yml` | Runs that check on every change |
| `CITATION.cff` | How to cite this work (GitHub shows the "Cite this repository" button) |
| `LICENSE` | MIT license for the code |
| `.nojekyll` | Stops GitHub Pages from processing the site with Jekyll |
| `.gitignore` | Files that Git does not track |

## Data

- USGS ComCat catalog, FDSN event service (`earthquake.usgs.gov/fdsnws/event/1/`), `eventtype=earthquake` only, M6+.
- GeoJSON feed of the last day, to include recent events.
- The data belong to the USGS. The browser keeps a copy in `localStorage` so the page loads faster.

## Run locally

Open `index.html` in a browser. If the browser blocks the requests when opening the file directly, serve the folder:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Publish

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.
Custom domain: Settings → Pages → Custom domain, plus a CNAME record at your DNS provider.

## Check before pushing changes

```bash
node tests/check.js
```

## Limitations

- It uses the preferred magnitude from ComCat; it does not replace old magnitudes with Mw one by one.
- Declustering is computed in the browser with fixed parameters (b = 1, d_f = 1.6).
- Only M6+ and M7+: below M6 the catalog is not homogeneous in time.

## References

- Zaliapin, I. and Ben-Zion, Y. (2013). Earthquake clusters in southern California I: Identification and stability. *Journal of Geophysical Research: Solid Earth*, 118, 2847–2864.
- Inspired by the page "Are there more earthquakes than usual this year?" from Earthquake Insights (stats.earthquakeinsights.com/unusual). This code is independent.

Built with assistance from Claude (Anthropic).

## Author

Amilcar Carrera-Cevallos · Guayaquil, Ecuador · ORCID 0000-0001-5554-2649

## Co-author

Claude Opus 5.5 <noreply@anthropic.com>
