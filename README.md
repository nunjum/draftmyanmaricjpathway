# Rohingya Response Console

An interactive audit of the public record on the Rohingya, built for **S11: Review materials and do new research to update perspectives on using AI for a research project** (Ethical Tech CoLab, Fall 2026).

It opens with a scenario tester for what could realistically happen to the Rohingya, then covers the International Court of Justice judgment of 19 November 2026 in *The Gambia v. Myanmar*, and what it means for about 1.2 million Rohingya refugees in Cox's Bazar and Bhasan Char, Bangladesh: biometric refugee data, food rations, climate risk, education, economics, and the business groups that fund Myanmar's military.

## What the site does

| Section | What you can do |
|---|---|
| `/futurepathways` | Test realistic futures to 2036: toggle ICJ compliance, Arakan Army safety guarantees, restored citizenship and Bangladeshi work rights, and set aid funding and resettlement places. Five presets; six pathway cards rate each outcome against evidence. A **/monte-carlo** tab runs each preset 200–3,000 times with uncertain inputs and shows the spread of outcomes. A **/3d-map** tab plays any preset year by year on a 3D terrain of Cox's Bazar and Teknaf |
| `/run` | Pick a lens (judgment, biometric data, food, climate, education, economy, military money) and run the checks |
| `/findings` | Filter 20 findings by urgency: *act first*, *act soon* or *needs review*. Each shows what the record says, what needs attention, and its sources |
| `/re-check` | Four facts compared then and now |
| `/modules` | Six modules: the ICJ vote, a biometric data route map, a ration chart with a household calculator, monsoon data, education funding, and a Sayari map of military-owned companies |
| `/research` | Five candidate research questions; each one builds a copy-ready brief for a deep-research agent |
| `/sources` | Every source used, linked |

## Run it

No build step. It is one self-contained `index.html`.

- **Locally:** open `index.html` in a browser.
- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root. The site will be at `https://<your-username>.github.io/<repo-name>/`.

## Research tools used

| Tool | Used for |
|---|---|
| Web search | The judgment, WFP rations, monsoon impacts, education funding, refugee data sharing |
| Tavily | Myanmar's rejection of the ruling and nationalist protests (late Nov 2026); Arakan Army control of Rakhine; UNHCR resettlement needs; full-page extraction |
| Sayari | Sanctions status and first-level holdings of Myanmar Economic Corporation (MEC) and Myanma Economic Holdings (MEHL) |

Sayari records:
- [Myanmar Economic Corporation Limited](https://graph.sayari.com/resource/entity/HnScpf2HFS3-Qf_x-0qwLQ)
- [Myanma Economic Holdings Public Company Limited](https://graph.sayari.com/resource/entity/PNCfdPZenKKPQYzg0983yg)

## Recommended research question

> After the ICJ's 2026 finding that Myanmar committed genocide, what governance model would let the Rohingya biometric registry serve aid, repatriation and reparations without exposing survivors to the state the court found responsible?

See `RESEARCH.md` for all five questions, the deep-research brief, and suggested updates to the Ethical Tech Lab research prompt.

## /futurepathways model assumptions

The scenario tester is an illustrative model, not a forecast.

| Input | Assumption |
|---|---|
| Starting population | 1,202,034 registered in Cox's Bazar and Bhasan Char (UNHCR/Bangladesh, Nov 2026) |
| Births | 2.7% a year (about 32,500; sources give 30,000–35,000) |
| Return, full conditions | ICJ compliance **and** Arakan Army safety: up to 60,000 a year for the first three years, then up to 5% a year without citizenship or 14% with it |
| Return, partial | Only one of the two: a 5,000-a-year pilot from year 3 |
| Resettlement | Set by the slider, capped at 3% of the camp population a year |
| Sea departures | 6,500 a year at 65% funding (the 2025 level), rising as funding falls, lower with work rights or a real return option; one in seven die or go missing |
| Stateless | Everyone in Bangladesh, everyone who left by sea, and returnees without restored citizenship |

### Monte Carlo tab

Each run draws these inputs at random (seeded, so results repeat), then runs the same yearly model to 2036:

| Input | Range |
|---|---|
| Birth rate | 2.5%–2.9% a year |
| Sea departures at 65% funding | 4,500–8,500 a year |
| Death rate at sea | 1 in 10 to 1 in 5 |
| Return pace with citizenship | 8%–18% of the camp population a year |
| Return pace without citizenship | 2%–8% a year |
| Chance a year's returns halt | 5%–30%, drawn each year |
| Resettlement delivered | 50%–100% of places pledged |
| Funding delivered | 80%–110% of the preset level |

It reports the median, middle 50% and middle 80% of runs for each preset, a year-by-year fan chart, and the share of runs that cross three thresholds (under 1M stateless, 600,000+ returned, 10,000+ lost at sea).

### Satellite map (GitHub Pages)

The /3d-map tab opens on a **satellite view** when the site runs on GitHub Pages: real imagery of Cox's Bazar, the camps, the Naf River and northern Rakhine, using [Leaflet](https://leafletjs.com/) with Esri World Imagery tiles (no API key). The same scenario controls drive overlays on top of the imagery:

- camp areas as outlined circles that fade as camps empty, with modelled population on hover
- route ribbons for returns, resettlement and boat departures, width set by that year's numbers, with an animated dashed line showing direction
- piles of dots where people end up (one dot = 5,000 people), plus a marker for Bhasan Char

Imagery © Esri, Maxar, Earthstar Geographics and the GIS user community; check Esri's terms of use before wider publication. Inside Claude's artifact viewer, outside tiles are blocked, so the page shows a note and falls back to the 3D sketch below. Use the **Satellite / 3D sketch** buttons to switch views.

### 3D map tab (fallback sketch)

A hand-drawn 3D terrain of the Cox's Bazar–Teknaf peninsula, the Naf River and northern Rakhine, rendered on a canvas with no external libraries. Pick a preset and press Play: the camps are drawn as dense fields of tarpaulin shelter roofs (one roof mark per about 1,500 people) on cleared hillsides, which empty out to faint outlines as people leave, and coloured ribbons trace returns across the Naf, resettlement via Cox's Bazar and boat departures into the Bay of Bengal. Ribbon width follows the number of people on each route that year, with small markers travelling along it to show direction. Dots collect where people end up (Rakhine, abroad, at sea), one dot per 5,000 people; coral dots are people lost at sea. Layers toggle routes and arrivals, camp shelters, landslide-prone slopes near camps, and labels. Drag or use the buttons to rotate, tilt and zoom; ⌂ returns to the camps view and ⤢ shows the whole region.

It is schematic: coastline, terrain and camp outlines are simplified, camp footprints are sized to their share of the population, and the population is split between camps by approximate shares (Camps 15, 26 and 1E follow UNHCR's October 2026 counts). Bhasan Char is off the map to the north-west.

Likelihood ratings on the pathway cards are this project's judgment from the cited evidence.

## Caveats

- Figures are as reported by each source on or before 30 November 2026. Some sources disagree (camp population ranges from 1.15M to 1.3M); see the contradiction notes in `RESEARCH.md`.
- The ration chart joins reported values; 2024 changes are not individually sourced.
- The Sayari map shows 10 of the first 25 direct holdings returned for each group, not the full list.
- Sayari shows ownership and sanctions, not budgets. Whether conglomerate revenue funded the 2017 operations is marked *couldn't confirm*.
- The page names no individual refugees and uses public sources only.

## Files

```
index.html    the site
README.md     this file
RESEARCH.md   research questions, brief, tooling notes
```
