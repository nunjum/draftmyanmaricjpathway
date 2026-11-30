# Research notes: S11 Rohingya project

Compiled 30 November 2026.

## Candidate research questions

1. **Biometrics after a genocide finding (recommended).** After the ICJ's 2026 finding that Myanmar committed genocide, what governance model would let the Rohingya biometric registry serve aid, repatriation and reparations without exposing survivors to the state the court found responsible?
   *Lens: data protection, consent under dependency, duty to prevent, humanitarian data responsibility.*
2. **Algorithmic ration tiers.** How accurate and fair is the vulnerability classification behind WFP's April 2026 tiered rations, who is misclassified, and what appeal and audit routes do refugees have?
3. **Sanctions and the duty to prevent.** Using corporate-graph data on MEC and MEHL, how far do sanctions on Myanmar's military conglomerates reach their subsidiaries and trade partners, and does the ICJ's widened duty to prevent create obligations for states trading with them?
4. **Climate finance as aid replacement.** Can climate-adaptation finance and early-warning systems in Cox's Bazar offset falling humanitarian funding, and whose risks rise if they cannot?
5. **Who is owed reparations.** How should reparations under the ICJ judgment be shared between Rohingya survivors and Bangladesh as an affected host state, and what evidence, including registry data, could support claims?

6. **Which future is realistic?** Given the ICJ ruling, Arakan Army control of northern Rakhine and shrinking aid, which durable solution (return, local integration, resettlement or citizenship) is achievable within ten years, and what would each require of Myanmar, the Arakan Army, Bangladesh and donors?
   *Lens: durable solutions, statelessness, non-state armed groups, burden-sharing. Pairs with the /futurepathways scenario tester.*

## Deep-research brief (for question 1)

Paste into a deep-research tool (Copilot Researcher, OpenAI Deep Research, Gemini, Claude). It should run 10+ minutes.

```
ROLE: Academic research agent. Run a long multi-source investigation (target 10+ minutes). Cite every claim with date.

RESEARCH QUESTION
After the ICJ's 2026 finding that Myanmar committed genocide, what governance model would let the Rohingya biometric registry serve aid, repatriation and reparations without exposing survivors to the state the court found responsible?

CONTEXT (as of 30 Nov 2026)
- ICJ, The Gambia v. Myanmar, 19 Nov 2026: genocide found 9–6; investigate and prosecute 13–2; reparations set in a later phase.
- Myanmar's president says it will not comply with "inappropriate" aspects.
- About 1.2 million Rohingya in Cox's Bazar and Bhasan Char; 150,000+ new arrivals since late 2024.
- 830,000+ records with biometrics sent to Myanmar (2018–21); refusing data processing can mean deregistration.
- WFP tiered rations since Apr 2026 ($12 / $10 / $7); 2026 appeal $710.5M, 26% below 2025.
- MEC and MEHL sanctioned in six jurisdictions (Sayari).

LENS: data protection, consent under dependency, duty to prevent, humanitarian data responsibility

TOOLS
- Web and Tavily search for news, NGO and academic sources; read full pages before citing.
- Sayari for ownership, sanctions and trade links of any company named.

METHOD
1. Read the ICJ summary and the dissents first.
2. Primary sources: UNHCR data portal, JRP, WFP, HRW, Amnesty, peer-reviewed work.
3. Include Rohingya-led sources and voices.
4. Keep a contradiction log of figures that differ, with dates.
5. Separate findings, contested claims and inference.
6. Do-no-harm check: name nothing that could identify individual refugees.

DELIVERABLES
- 2–3 page synthesis with a gap statement.
- 3 sub-questions and a feasible capstone method.
- Table of 15+ sources with date, type and reliability.
- Data points for a dashboard, each with source and date.
```

The live site builds the same brief for the other four questions.

## Suggested updates to the Ethical Tech Lab research prompt

| Add | Why this topic exposed the gap |
|---|---|
| A currency gate | The ruling was 11 days old. The agent should date every fact and flag anything newer than its training. |
| A do-no-harm screen | For a genocide-surviving population, ask what could go wrong if the research is published: identifiable data, camp locations, sources at risk. |
| An affected-voices check | Most material comes from agencies and courts. Require a share of Rohingya-led sources. |
| A dissent pass | Six of fifteen judges dissented. Ask for the strongest opposing reading. |
| A contradiction log | Population, learning-centre and funding figures disagree across sources. |
| A dashboard handoff | End with data points plus source and date, so research flows into the build step. |

## Tool comparison

| Tool | What it added | Limit it showed |
|---|---|---|
| Web search | Broad coverage of the judgment, rations, climate and education | Snippets only; some pages would not load |
| Tavily | Myanmar's rejection of the ruling and protests from the past week; full-page reads | Returned an unrelated company record for "ICJ"; needs filtering |
| Sayari | Sanctions status and first-level holdings of MEC and MEHL, with record links | Ownership and sanctions, not budgets or intent; long holdings lists need sampling |

## Contradiction log

| Figure | Values found | Likely reason |
|---|---|---|
| Camp population | 1.15M; 1,197,411 (May 2026); about 1.2M; about 1.3M | Registered vs. including unregistered new arrivals; different dates |
| Learning centres | 3,724 (UNICEF, Oct 2025); 6,400+ (June 2025); 6,500+ (2024) | Closures and mergers after June 2025 cuts |
| New arrivals | 146,989 (Mar 2026); 152,029 (May 2026); about 220,000 estimated | Biometrically identified vs. estimated total |
| 2026 funding gap | 37% (May); 71% for resilience lines | Overall plan vs. sub-sectors |

## Note on the Lab prompt

The Ethical Tech Lab LinkedIn post ("A journey into AI Academic Paper Research") could not be retrieved during this run, so the question framework above was built independently. Re-run it through the Lab's prompt to compare.
