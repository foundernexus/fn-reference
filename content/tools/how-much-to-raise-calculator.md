---
title: "How much to raise calculator: round size and dilution"
description: "How much to raise: burn plan + buffer, rounded up. A ramp from $100K to $150K over 18 months plus a 3-month buffer needs $2.7M, or 18.37% at a $12M pre-money."
slug: how-much-to-raise-calculator
section: tools
cluster: fundraising
layout: calculator
calculator_js: how-much-to-raise-calculator.js
target_query: how much to raise calculator
date: 2026-12-25
close: A round sized to the plan still has to survive a slower raise and a slower hiring market. Founders who have sized a seed or Series A from a burn plan will pressure-test your runway target, buffer, and dilution in a VEN session.
disclaimer: not-legal-tax
draft: false
related:
- tools/runway-calculator
- library/fundraising/seed-fundraising-process
- library/fundraising/when-to-raise-series-a
- library/fundraising/pre-money-vs-post-money
- tools/safe-dilution-calculator
- tools/option-pool-shuffle-calculator
- library/fundraising
---

Size the round from the cash your plan burns, not from what similar companies raised. Add up your planned monthly net burn over the months of runway you want, add a buffer, subtract cash you already hold, and round up. With the defaults below, net burn ramps from $100,000 to $150,000 over 18 months. That plan burns **$2,250,000**. A 3-month buffer at the ending burn adds **$450,000**, so the round is **$2,700,000**. At a $12M pre-money, new investors own **18.37%**. Enter your own burn plan, target, buffer, and valuation below. Your numbers stay in this browser tab. Not legal or tax advice.

:::takeaways
- Round size = planned burn over the target months + buffer − cash on hand, rounded up. Planned burn follows your burn path: flat, a straight-line ramp, or monthly growth.
- Runway = cash ÷ monthly net burn (Kruze). Kruze says Seed and Series A companies should plan at least **18** months of runway.
- Carta calls **12 to 18** months of runway a common target, says to add a buffer for unexpected costs, and says to plan for at least **24 to 30** months because gaps between rounds have lengthened.
- Carta's Q1 2026 median time between rounds was **2.0** years from seed to Series A and **2.1** years from Series A to B.
- Dilution = round size ÷ post-money. Carta's Q2 2026 median dilution was **19.4%** at seed, **18.7%** at Series A, and **13.4%** at Series B.
:::

## What the calculator returns

:::highlight
The cash your plan burns, the buffer, the round size after rounding, and the dilution at your valuation.
:::

| Output | Formula | Source |
| --- | --- | --- |
| Planned burn, flat | Monthly net burn × months | Runway = cash ÷ monthly net burn (Kruze) |
| Planned burn, straight-line ramp | Months × (start burn + end burn) ÷ 2 | Arithmetic for a straight-line ramp |
| Planned burn, monthly growth | Start burn × ((1 + growth) ^ months − 1) ÷ growth | Arithmetic for compound monthly growth |
| Buffer | Buffer months × burn in the last target month, or buffer % × planned burn | Buffer for unexpected costs (Carta); pricing buffer months at the ending burn is our assumption |
| Raise needed | Planned burn + buffer − cash on hand | Arithmetic |
| Round size | Raise needed, rounded up to your step ($50,000 by default) | Arithmetic |
| Dilution, pre-money entered | Round size ÷ (pre-money + round size) | Arithmetic |
| Dilution, post-money entered | Round size ÷ post-money | Arithmetic |

Pick the burn path that matches your plan. Use flat burn if spend holds steady. Use the straight-line ramp if you know today's burn and where the hiring plan lands at the end. Use monthly growth if burn rises by a steady percentage, for example as you add people each month.

## How long the money has to last

:::highlight
Set the runway target from the gap to your next round, then add the months a raise takes.
:::

| Measure | Figure | Source |
| --- | --- | --- |
| Minimum runway for Seed or Series A | At least **18** months | Kruze Consulting, startup runway |
| When to start planning the next raise | With **12** months of runway left | Kruze Consulting, startup runway |
| Common runway target | **12 to 18** months, plus a buffer for unexpected costs | Carta, startup funding guide |
| Runway Carta says to plan for | At least **24 to 30** months | Carta, startup funding guide |
| Median time, seed to Series A | **2.0** years, Q1 2026 | Carta, State of Private Markets Q1 2026 |
| Median time, Series A to Series B | **2.1** years, Q1 2026 | Carta, State of Private Markets Q1 2026 |
| Median wait before a Series A | **774** days, about 2.1 years, Q4 2024 | Carta, startup funding guide |

Kruze defines runway as cash ÷ monthly net burn and recommends averaging the last 3 to 6 months of net burn when you set the starting point. Its example: $4.2M ÷ $350,000 = 12 months. The same definition runs in reverse here. You pick the months and solve for the cash.

The gap between rounds is why the target matters. A round that funds 18 months leaves little room if the next one takes the median two years. Carta calls the Q1 2026 gaps historically elevated and notes that early-stage gaps are starting to shorten. Plan for the gap you expect, and use the buffer for the slip.

## Dilution at your valuation

:::highlight
Dilution is the round divided by the post-money. A higher valuation lowers it, and a bigger round raises it.
:::

| Stage | Median dilution | Median round size | Median post-money | Source |
| --- | --- | --- | --- | --- |
| Seed | **19.4%** | **$4.5M** | **$23.9M** | Carta Round Benchmarking Tool, Q2 2026 |
| Series A | **18.7%** | **$14.7M** | **$76.3M** | Carta Round Benchmarking Tool, Q2 2026 |
| Series B | **13.4%** | **$23.3M** | **$166.2M** | Carta Round Benchmarking Tool, Q2 2026 |

Carta's Series A guide says investors buy **10% to 30%** of the company across most Series A rounds. Kruze puts equity round dilution at **10% to 30%**. Compare the calculator's dilution with the median for your stage. If your number sits well above it, the round is large for the valuation, and you can test a shorter target, a smaller buffer, or a different valuation.

The dilution shown covers this round's new money only. Option pool increases and converting SAFEs or notes dilute existing holders too. Model those with the [SAFE dilution calculator](/tools/safe-dilution-calculator/) and the [option pool shuffle calculator](/tools/option-pool-shuffle-calculator/). To check whether a valuation is pre-money or post-money, read [pre-money vs post-money valuation](/library/fundraising/pre-money-vs-post-money/).

## Three worked examples

:::highlight
We worked each one by hand, then entered it here. The calculator matched to the dollar.
:::

| Example | Inputs | Planned burn | Buffer | Round size | Dilution |
| --- | --- | --- | --- | --- | --- |
| 1. Default, straight-line ramp | $100,000 rising to $150,000 over 18 months, 3-month buffer, $12M pre-money | **$2,250,000** | **$450,000** | **$2,700,000** | **18.37%** |
| 2. Flat burn, percent buffer, post-money | $200,000 a month for 24 months, 15% buffer, $40M post-money | **$4,800,000** | **$720,000** | **$5,550,000** | **13.88%** |
| 3. Monthly growth, cash on hand | $50,000 growing 5% a month for 18 months, 2-month buffer, $300,000 cash on hand, $8M pre-money | **$1,406,619** | **$229,202** | **$1,350,000** | **14.44%** |

Example 1: 18 × ($100,000 + $150,000) ÷ 2 = $2,250,000. The buffer is 3 × $150,000 = $450,000. The total, $2,700,000, is already a multiple of $50,000. Dilution = $2,700,000 ÷ ($12,000,000 + $2,700,000) = 18.37%.

Example 2: 24 × $200,000 = $4,800,000. The buffer is 15% × $4,800,000 = $720,000. The total, $5,520,000, rounds up to $5,550,000. Dilution = $5,550,000 ÷ $40,000,000 = 13.88%, and the pre-money is $34,450,000.

Example 3: burn in month 18 is $50,000 × 1.05^17 = $114,601. Planned burn = $50,000 × (1.05^18 − 1) ÷ 0.05 = $1,406,619. The buffer is 2 × $114,601 = $229,202. Cash needed is $1,635,821. After $300,000 on hand, the raise needed is $1,335,821, which rounds up to $1,350,000. Dilution = $1,350,000 ÷ $9,350,000 = 14.44%.

All three are labeled hypotheticals, not benchmarks.

## Tie the round to a milestone

:::highlight
Size the round to reach the next fundable milestone, then check that the cash covers the months to get there.
:::

The [seed fundraising process](/library/fundraising/seed-fundraising-process/) sizes the ask to the next fundable milestone, usually 12 to 18 months out. Run this calculator on the burn plan that reaches that milestone. If the milestone needs 20 months and the round funds 18, change the plan or the round before you pitch.

For a Series A, check readiness before you size the round. [When to raise Series A](/library/fundraising/when-to-raise-series-a/) covers the growth, retention, and runway signals investors look for. Then put the hiring plan into the [runway calculator](/tools/runway-calculator/) to see the month cash runs out.

## Mistakes

- Sizing the round from the median round size for your stage. The median tells you what others raised, and your burn plan tells you what you need.
- Using today's burn for a plan that adds hires. Use the ramp or growth path instead.
- Leaving out the buffer. Carta says to add one for unexpected costs.
- Forgetting cash on hand. Money you already hold reduces the raise.
- Reading dilution without the pool and SAFEs. The new money is one part of the dilution at a priced round.
- Planning 18 months when the median gap to the next round is about two years (Carta, Q1 2026).

## Sources

- [Kruze Consulting, Build a Rolling Cash Forecast to Maximize Startup Runway](https://kruzeconsulting.com/blog/build-a-rolling-cash-forecast/). 22 February 2026. Net burn = cash out − cash in; runway = cash ÷ monthly net burn; $4.2M ÷ $350,000 = 12 months; average the last 3 to 6 months of net burn.
- [Kruze Consulting, Calculate Your Startup's Runway](https://kruzeconsulting.com/startup-runway/). Seed or Series A companies should plan at least **18** months of runway; start planning the next fundraise with **12** months left; under **6** months, be close to securing the next round.
- [Kruze Consulting, Key Insights into Venture Debt for Startups](https://kruzeconsulting.com/blog/insights-into-venture-debt/). Bryan Long, 12 June 2025. Equity rounds **10–30%** dilution.
- [Carta, Startup funding: a guide to raising startup capital](https://carta.com/learn/startups/fundraising/). Target amount based on projected monthly expenses for at least **12 to 18** months, plus a buffer for unexpected costs; **12 to 18** months a common target; plan for at least **24 to 30** months; median Series A in Q4 2024 waited **774** days (about 2.1 years) since its previous round.
- [Carta, State of Private Markets Q1 2026](https://carta.com/data/state-of-private-markets-q1-2026-full-report/). Median time between primary rounds: seed to Series A **2.0** years, Series A to B **2.1** years; historically elevated; early-stage intervals beginning to compress.
- [Carta, Series A funding: How to raise your first priced round](https://carta.com/learn/startups/fundraising/series-a/). 7 October 2026. Round Benchmarking Tool, Q2 2026 medians: dilution **19.4%** (seed), **18.7%** (Series A), **13.4%** (Series B); round size **$4.5M**, **$14.7M**, **$23.3M**; post-money **$23.9M**, **$76.3M**, **$166.2M**; investors buy **10%–30%** across most Series A rounds.
