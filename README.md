# After the Verdict: The Rohingya, the Court and What Comes Next

An evidence page on the Rohingya after the International Court of Justice judgment of 19 November 2026 in *The Gambia v. Myanmar*, built for **S11: Review materials and do new research to update perspectives on using AI for a research project** (Ethical Tech CoLab, Fall 2026).

It covers what the ruling means for about 1.2 million Rohingya refugees in Cox's Bazar and Bhasan Char, Bangladesh: possible futures, biometric refugee data, food rations, climate risk, education, economics, and the business groups that fund Myanmar's military.

## Pages

Each section is its own page, linked from the top menu, with shared `style.css` and `app.js`. Research questions have their own links within the research page, for example `research.html#sanctions`.

| Page (file) | What it contains |
|---|---|
| Overview (`index.html`) | The ruling in brief, four key figures, and links to every page |
| Future pathways (`future-pathways.html`) | **Explore a scenario:** set ICJ compliance, Arakan Army safety guarantees, restored citizenship, Bangladeshi work rights, aid funding and resettlement places, and see where people could be by 2036. **Range of outcomes:** each of five scenarios calculated 200–3,000 times with uncertain inputs. **Map:** the scenarios year by year on a satellite map (GitHub Pages). Six cards assess each pathway against evidence |
| Findings (`findings.html`) | A topic filter (the ruling, biometric data, food, climate, education, economy and protection, military finances); each topic shows a short summary and four key statistics, then its findings. 20 findings in all, sorted as *most urgent*, *urgent* or *contested or unconfirmed*, each with what the record says, what needs attention, and its sources |
| Then and now (`then-and-now.html`) | Four facts compared over time |
| Topics (`topics.html`) | Six topics in depth: the ICJ vote, where refugee biometric data goes, a ration chart with a household calculator, monsoon data, education funding, and a Sayari map of military-owned companies |
| Research (`research.html`) | Six research questions, each with its own full-width write-up and link (`#biometrics`, `#rations`, `#sanctions`, `#climate`, `#reparations`, `#futures`): search notes, summary, evidence, findings, gaps, analysis and implications, plus a copy-ready prompt for a longer AI research run |
| Method (`method.html`) | Tools used, where sources disagree, suggested updates to the Ethical Tech Lab prompt, and a comparison of the research tools |
| Sources (`sources.html`) | Every source used, linked |

## Run it

No build step. Upload all the files to the root of the repository; the pages share `style.css` and `app.js`.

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

See `RESEARCH.md` for all six questions with their write-ups, the research prompt, and suggested updates to the Ethical Tech Lab research prompt.

## Future pathways model assumptions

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

### Range of outcomes tab

Each model run draws these inputs at random (seeded, so results repeat), then runs the same yearly model to 2036:

| Input | Range |
|---|---|
| Birth rate | 2.5%–2.9% a year |
| Sea departures at 65% funding | 4,500–8,500 a year |
| Death rate at sea | 1 in 10 to 1 in 5 |
| Return pace with citizenship | 8%–18% of the camp population a year |
| Return pace without citizenship | 2%–8% a year |
| Chance a year's returns halt | 5%–30%, drawn each year |
| Resettlement delivered | 50%–100% of places pledged |
| Funding delivered | 80%–110% of the scenario's level |

It reports the median, middle 50% and middle 80% of runs for each scenario, a year-by-year fan chart, and the share of runs that cross three thresholds (under 1M stateless, 600,000+ returned, 10,000+ lost at sea).

### Satellite map (GitHub Pages)

The Map tab opens on a **satellite view** when the site runs on GitHub Pages: real imagery of Cox's Bazar, the camps, the Naf River and northern Rakhine, using [Leaflet](https://leafletjs.com/) with Esri World Imagery tiles (no API key). The same scenario controls drive overlays on top of the imagery:

- camp areas as outlined circles that fade as camps empty, with modelled population on hover
- route ribbons for returns, resettlement and boat departures, width set by that year's numbers, with an animated dashed line showing direction
- piles of dots where people end up (one dot = 5,000 people), plus a marker for Bhasan Char

Imagery © Esri, Maxar, Earthstar Geographics and the GIS user community; check Esri's terms of use before wider publication. Inside Claude's artifact viewer, outside map imagery is blocked, so the map area shows a note there; the figures beside it still update. Pick a scenario and press **Show change over time** to step through 2026–2036. Layers toggle routes and arrivals, camp areas and labels.

## Caveats

- Figures are as reported by each source on or before 30 November 2026. Some sources disagree (camp population ranges from 1.15M to 1.3M); see the contradiction notes in `RESEARCH.md`.
- The ration chart joins reported values; 2024 changes are not individually sourced.
- The Sayari map shows 10 of the first 25 direct holdings returned for each group, not the full list.
- Sayari shows ownership and sanctions, not budgets. Whether conglomerate revenue funded the 2017 operations is marked *couldn't confirm*.
- The page names no individual refugees and uses public sources only.

## Files

```
index.html             Overview
future-pathways.html   Future pathways (scenarios, range of outcomes, satellite map)
findings.html          Findings
then-and-now.html      Then and now
topics.html            Topics
research.html          Research write-ups
method.html            Method
sources.html           Sources
style.css              shared styles
app.js                 shared script
README.md              this file
RESEARCH.md            research questions, write-ups, prompt, tooling notes
```
