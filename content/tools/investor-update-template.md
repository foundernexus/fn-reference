---
title: "Investor update template builder: monthly email with runway"
description: "Fill in TL;DR, KPIs, highlights, lowlights, asks, and cash. Copy a clean monthly investor update with runway worked out. Nothing leaves your browser."
slug: investor-update-template
section: tools
cluster: board
layout: calculator
calculator_js: investor-update-template.js
target_query: investor update template
date: 2026-12-15
close: A clean update keeps investors warm. The asks are where it pays off. Founders who have kept a cap table engaged through a bad quarter will pressure-test your next update and your asks in a VEN session.
disclaimer: not-legal-tax
ven_playbook: concepts/material-change-update
ven_playbook_label: VEN playbook note on investor updates that land
draft: false
related:
- library/board/monthly-investor-update
- library/board/missed-plan-reforecast
- library/board/series-a-board-meeting-agenda
- tools/runway-calculator
- library/fundraising/when-runway-runs-out
- library/finance/nrr-vs-grr-board-pack
- library/board
---

A monthly investor update is a short email in a fixed order: TL;DR, the same KPIs every month, highlights, lowlights with the fix, next month's priorities, specific asks, then cash and runway. Fill in the form below and copy the result into your email. The builder works out runway as cash on hand ÷ monthly net burn, the formula Kruze uses. Monthly is the most common cadence, at **65%** of structured sends in Visible's 2026 benchmarks. Warp says most strong updates run **200–400** words plus a metrics table. Everything you type stays in this browser tab. Not legal, tax, or investment advice.

:::takeaways
- Send monthly before Series B (Warp). Visible counts **65%** of updates as monthly, **22%** quarterly, **13%** weekly.
- Keep the order and the KPI list fixed so investors can read the trend. Warp's minimum: ARR or MRR with the monthly change, NRR or churn, cash, burn, runway.
- Runway months = cash on hand ÷ monthly net burn. Net burn is cash out minus cash in, averaged over the last 3 to 6 months (Kruze).
- Write the lowlights. Visible finds highlights the most used block and lowlights the least used.
- Make the asks specific. First Round's Paul Arnold wants a wish list of named customers, partners, and firms.
:::

## What the builder writes

:::highlight
Nine blocks, in the order an investor scans them. Empty blocks drop out, except cash and runway.
:::

| Block | What goes in | Source for the block |
| --- | --- | --- |
| Subject and opener | Company, month, one line | Our format |
| TL;DR | Two or three lines an investor can stop after | Warp (YC format: executive summary); Founder Collective template |
| KPIs | Same metrics every month, this month vs last, with the change | Warp metrics minimum |
| Highlights | Wins with names and numbers | Warp; Visible block usage |
| Lowlights | What went wrong and the fix | Warp; Visible block usage |
| Next month | Priorities, and why they changed if they did | Warp (priorities for next month) |
| Asks | Numbered, one person or role per line | Warp (asks are the most underused section); First Round wish list |
| Cash and runway | Cash, net burn, runway in months | Warp metrics minimum; Kruze formula |
| Thank-yous | Who helped this month | Warp (shout-outs); First Round |

Pick plain text for an email client or Markdown for Notion, Slack, or a doc. In Markdown the KPIs render as a table. In plain text each KPI is one line with last month and the change. A value typed with a % sign shows its change in points (110% to 112% is +2.0 pts). Other values show the percent change ($1,110,000 to $1,200,000 is +8.1%).

The page makes no network calls and stores nothing. No cookies and no local storage. Close the tab and the draft is gone, so copy it first.

## Runway math, checked by hand

:::highlight
Runway months = cash on hand ÷ monthly net burn. The builder shows one decimal.
:::

| Example | Cash on hand | Monthly net burn | By hand | Builder shows |
| --- | --- | --- | --- | --- |
| 1. The default example | $3,600,000 | $240,000 | 3,600,000 ÷ 240,000 = 15 | **15.0 months** |
| 2. Kruze's example | $4,200,000 | $350,000 | 4,200,000 ÷ 350,000 = 12 | **12.0 months** |
| 2b. Kruze, burn cut | $4,200,000 | $280,000 | 4,200,000 ÷ 280,000 = 15 | **15.0 months** |
| 3. Odd numbers | $2,750,000 | $310,000 | 2,750,000 ÷ 310,000 = 8.87 | **8.9 months** |
| 4. Cash-flow positive | $1,500,000 | −$20,000 | Net burn below zero | **Not burning cash** |

We made up examples 1, 3, and 4. Example 2 is Kruze's: **$4.2M** of cash at **$350K** of net burn is **12** months, and cutting burn to **$280K** stretches it to **15**. The snapshot holds burn flat. If you plan hires or expect revenue growth, use the [runway calculator](/tools/runway-calculator/) for months to cash-out with the plan in it, and quote that number instead.

## Before you send

:::highlight
Same metrics, same day, every month. Send the bad month too.
:::

**Keep definitions fixed.** Use the ARR, NRR, and burn definitions from your board pack so the update and the pack match. The [NRR vs GRR page](/library/finance/nrr-vs-grr-board-pack/) covers the retention pair.

**Send it yourself, in the body.** Warp says the CEO sends it, not a comms manager. It also says the whole update should read in under two minutes, with no click needed to get the substance. The builder counts words under the output.

**Name the ask.** "Intros to health system CFOs" gets action. "Let us know if you can help" does not. Paul Arnold at First Round asks founders for a wish list of target customers, partners, and firms in a set time frame.

**Send the bad month.** Warp tells founders to keep sending in bad times. If you will miss plan, call your board members before the email goes out ([how to tell the board you missed the plan](/library/board/missed-plan-reforecast/)). Then the lowlights and the cash line carry the same story.

**Keep decisions out of it.** An update keeps the relationship warm between meetings. Decisions belong in the board meeting ([VEN session](https://www.venexecs.com/?utm_source=founderdecisions&utm_medium=referral&utm_campaign=library&utm_content=investor-update-template)). Bring them to a [decision-first board meeting](/library/board/series-a-board-meeting-agenda/).

For cadence, open rates by audience, and send-day data, read the [monthly investor update guide](/library/board/monthly-investor-update/). If runway is under a year, read [when runway runs out](/library/fundraising/when-runway-runs-out/) before you write the cash line.

## Sources

- [Visible, 2026 Investor Update Benchmarks](https://visible.vc/reports/investor-update-benchmarks/). Read 15 December 2026. Cadence of structured sends: monthly **65%**, quarterly **22%**, weekly **13%**. Highlights is the most used content block; Lowlights the least used.
- [Warp, How to write investor updates](https://www.warp.co/blog/how-to-write-investor-updates). Ayush Sharma, last updated July 2026. YC format with six sections (executive summary, metrics, highlights, lowlights, shout-outs, priorities); asks most underused; metrics minimum of MRR or ARR with month-over-month change, NRR or churn, cash, burn, runway; read in under two minutes; most great updates **200–400** words plus a metrics table; pre–Series B monthly; CEO sends; send in bad times.
- [Kruze Consulting, Build a Rolling Cash Forecast to Maximize Startup Runway](https://kruzeconsulting.com/blog/build-a-rolling-cash-forecast/). 22 February 2026. Runway (months) = current cash balance ÷ current monthly net burn; **$4,200,000** ÷ **$350,000** = **12** months; **$280,000** net burn gives **15** months; average net burn over the last **3–6** months.
- [First Round Review / Paul Arnold, You Aren't Getting the Most Out of Your Investors](https://review.firstround.com/you-arent-getting-the-most-out-of-your-investors-this-is-how-to-start/). Published 3 March 2015, updated 29 February 2024. At least two updates per quarter covering wins and challenges; a wish list of target customers, partnerships, and firms; thank investors who helped.
- [Founder Collective / Micah Rosenbloom, A fill-in-the-blank investor update template for busy founders](https://foundercollective.com/blog/a-fill-in-the-blank-investor-update-template-for-busy-founders/). 28 September 2017. Fill-in structure opening with a TL;DR, then metrics, narrative, what I feel good about, what I am freaked out about, what I need help with.
- [VEN session](https://www.venexecs.com/?utm_source=founderdecisions&utm_medium=referral&utm_campaign=library&utm_content=investor-update-template). Operator judgment: updates keep the relationship continuous between board meetings and are not a decision forum. Not a survey.
