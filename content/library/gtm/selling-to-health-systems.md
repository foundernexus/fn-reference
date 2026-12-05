---
title: "Selling to hospitals: sponsors, BAAs, and pilot gates"
description: "Hospitals run on a 1.1% median margin. To sell to one, find the executive who owns the budget, sign the BAA early, and write the pilot expansion gate first."
slug: selling-to-health-systems
section: library
cluster: gtm
layout: article
target_query: selling to hospitals
date: 2026-12-05
close: Founders who have sold software into health systems will pressure-test your sponsor map, integration plan, and pilot expansion terms in a VEN session.
ven_playbook: getting-customers/selling-to-health-systems
ven_playbook_label: VEN playbook on selling into health systems
draft: false
related:
- library/gtm
- library/gtm/sell-to-enterprise
- library/gtm/pilot-to-paid-contract
- library/gtm/soc-2-for-startups
- library/gtm/internal-champion
- library/gtm/channel-partnerships-co-selling
---

Sell to a hospital through an executive who controls budget, usually the COO or the head of a department, with the physician champion as your proof of adoption. Bring the financial case already built: a cost you cut, a line item you replace, or revenue the hospital can bill. Sign the business associate agreement (BAA) and clear the security review in parallel with the clinical evaluation. Write the pilot's expansion trigger before kickoff. Hospitals have little room for a failed bet. The median US hospital ran a **1.1%** year-to-date operating margin through September 2026 in Kaufman Hall's sample of more than **1,300** hospitals. Health system leaders in Menlo Ventures' 2025 survey reported buying cycles of **6.6** months for AI tools and **8.0** months for traditional IT.

:::takeaways
- Find the system sponsor before the pilot. A physician champion drives adoption on the floor, and the COO or department executive gets the budget and the IT staff assigned (VEN session).
- Price against the hospital's margin. A **1.1%** median operating margin (Kaufman Hall, September 2026) leaves no unfunded budget line for a new tool. Show the saving or the billable revenue.
- Sign the BAA early if you touch patient data. HHS requires one before a hospital shares protected health information with you, and you become directly liable under HIPAA.
- Start with one-way data into the EHR. Epic and Oracle Health run **43.7%** and **21.9%** of US acute care hospitals (KLAS 2026), so build for those two first.
- Write the expansion gate into the pilot contract: the clinical, operational, and financial thresholds that trigger a system contract with no second committee round (VEN session).
:::

This page covers what is specific to hospitals and health systems: thin margins, the committees that review new products, HIPAA and the BAA, EHR integration, and the path from one pilot to a system contract. For buying-group mapping and procurement in any large account, read [selling to the enterprise](/library/gtm/sell-to-enterprise/). For the security report itself, read [SOC 2 for startups](/library/gtm/soc-2-for-startups/). For pilot pricing and conversion terms, read [pilot to paid contract](/library/gtm/pilot-to-paid-contract/).

## The hospital market you are selling into

| Measure | Figure | Source |
| --- | --- | --- |
| US hospitals | **6,100** | AHA Fast Facts 2026 (2024 AHA Annual Survey) |
| Community hospitals | **5,121**, of which **3,567** belong to a system and **1,797** are rural | AHA Fast Facts 2026 |
| Median year-to-date operating margin, adjusted for allocations | **1.1%** through September 2026 | Kaufman Hall National Hospital Flash Report, more than **1,300** hospitals |
| Margin gap between higher- and lower-performing hospitals | **19** percentage points | Kaufman Hall, September 2026 data |
| Average buying cycle at health systems | **6.6** months for AI, **8.0** months for traditional IT | Menlo Ventures 2025, Morning Consult survey of **410+** provider technology decision makers |
| Average buying cycle at outpatient providers | **4.7** months for AI, **6.0** months for traditional IT | Menlo Ventures 2025 |
| Acute care EHR share of hospitals, 2025 | Epic **43.7%**, Oracle Health **21.9%**, MEDITECH **14.7%** | KLAS, US Acute Care EHR Market Share 2026 |

Source: AHA; Kaufman Hall, a Vizient company; Menlo Ventures; KLAS Research as reported by TechTarget.

Read the Menlo cycle figures as averages reported by buyers, from an investor in health AI companies. They do not tell you how long a first-time vendor waits. The margin figure sets the tone for every meeting. In the VEN session, a venture partner with **16** years on health system boards said many systems, rural and community hospitals in particular, have no spare staff to evaluate new vendors or work out how to fund them.

## Do the financial math before the first meeting

VEN session judgment: hospital boards rarely pick vendors, but they set the annual priorities, such as cutting the cost of care or lowering emergency department admissions. Tie your product to one of those priorities by name. Then show the finance team where the money comes from: a hard cost cut, a contract you replace, or net-new revenue such as billable codes or shared savings under value-based care. If the hospital has to find a new budget line, the conversation stalls.

Illustrative, not data from any hospital. A hospital with **$500M** in operating revenue at the **1.1%** median margin earns about **$5.5M** in operating income for the year. A **$250,000** annual contract equals about **4.5%** of that. The CFO will ask which cost goes away to pay for it.

## The gates a hospital deal passes

:::highlight
Each reviewer can say nothing and lose nothing. The executive sponsor sets their deadlines.
:::

| Gate | Who reviews | What they ask for | What to bring |
| --- | --- | --- | --- |
| Clinical champion | Physicians or nurse leaders in the department | Outcomes, workflow time, clinical credibility | Peer references and outcome data from a similar site |
| Executive sponsor | COO or department executive | Fit with system strategy, total cost of care, margin effect | The financial case, built for them (VEN session) |
| Value analysis or product review | Multidisciplinary committee with supply chain, clinicians, and finance | Evidence, cost, and comparison with what the hospital uses now | A one-page evidence and cost summary |
| IT and security review | IT, information security, privacy office | Security questionnaire, integration load, data flows | Security packet, SOC 2 report if you have one, data flow diagram |
| BAA and legal | Privacy officer and counsel | A BAA if you handle protected health information; contract terms | Your own BAA template, reviewed by healthcare counsel |
| Finance and contracting | CFO's team and procurement | Budget source and payment terms | The saving or revenue line, and a contract with the pilot gate written in |

Source: VEN session for the roles and the sponsor point; GHX/AHVAP 2024 survey for value analysis committee makeup; HHS for the BAA requirement.

Value analysis committees sit close to supply chain. Ask your champion whether new software goes through one at this hospital or through IT governance. Physicians are often thin on these committees. In the 2024 GHX/AHVAP survey of **1,635** value analysis leaders, **85.11%** reported less-than-strong physician engagement, and about **32%** said their organization relies mainly on evidence-based decision-making. Bring the evidence yourself. Do not count on your champion to present it.

The VEN session panel put the stall down to sponsorship. If IT staff seem indifferent to a department's problem, the usual cause is that no system executive has approved a budget. Once one does, IT and project management get assigned people and weekly check-ins start.

## Sign the BAA before patient data moves

If your product creates, receives, stores, or transmits protected health information for a hospital, you are a business associate under HIPAA. HHS lets the hospital share that data with you only after it gets written assurances in a BAA (45 CFR 164.502(e)). Since the 2013 Omnibus Rule, you are also directly liable for parts of the HIPAA Rules. Your own vendors that touch the data, such as your cloud host, count as business associates too and need their own agreements with you.

| Rule | What it means for you | Source |
| --- | --- | --- |
| BAA before disclosure | No protected health information moves until you and the hospital sign the BAA | HHS, Business Associates guidance |
| Subcontractors | Your vendors that handle the data sign a BAA with you | HHS, Business Associates guidance |
| Breach notice to the hospital | No later than **60** days after you discover a breach | HHS, Breach Notification Rule |
| Hospital's notice to HHS | Within **60** days when a breach affects **500** or more people | HHS, Breach Notification Rule |
| Civil penalties, lowest tier | **$145** to **$73,011** per violation; **$2,190,294** calendar-year cap | Federal Register, 28 January 2026 |
| Proposed annual verification | Hospitals would get written verification of your technical safeguards at least once every **12** months | HHS proposed Security Rule, 90 FR 898, 6 January 2025 (not final) |

The proposed Security Rule is not law yet. The 2026 Unified Agenda moved its projected final action to July 2027 (McDermott Will & Schulte). Plan for it anyway: keep written evidence of your safeguards ready to send each year.

Not legal, tax, or compensation advice. Have healthcare counsel review your BAA, pilot terms, and any referral arrangement.

Have your own BAA ready, reviewed by healthcare counsel, and send it with the security packet. Run the BAA, the security questionnaire, and the clinical evaluation at the same time. In Rock Health's 2017 founder interviews, one CEO selling to health plans described six to eight months for the technical security assessment alone.

## Stage the EHR integration

VEN session judgment, from a former health system chief medical officer: build only the integration the first workflow needs.

| Level | What it does | When to build it |
| --- | --- | --- |
| Level 1 | One-way delivery of your output into the EHR for clinicians to read | At launch; quicker for IT to approve |
| Level 2 | Wider data exchange in both directions for specific fields | Once the hospital pulls for it |
| Level 3 | Full two-way integration | When the workflow requires it |

Source: VEN session (judgment, not a survey).

Build for Epic and Oracle Health first. KLAS counts Epic at **43.7%** of acute care hospitals and Oracle Health at **21.9%** after 2025, with MEDITECH at **14.7%**. KLAS also found the number of hospitals making EHR purchase decisions fell **40%** from 2024. Many systems moved money toward AI and tools with faster financial returns, which helps a startup with a clear saving. The session panel added that a listing in an EHR vendor's marketplace takes up-front application work and can shorten implementation, though each hospital still runs its own security review and BAA.

## Write the path from pilot to system contract

:::highlight
A pilot that proves the clinical case and skips the financial one does not expand.
:::

Write the expansion trigger into the pilot agreement before kickoff (VEN session). Without it, a successful pilot goes back to a committee that asks what to do next.

| Term | What to write down |
| --- | --- |
| Clinical and operational target | The outcome and the workflow measure, with the baseline and the date you will measure |
| Financial target | The saving or revenue figure the finance team needs to see |
| Expansion trigger | If the targets are met, the system contract starts on named sites at a named price |
| Owner | The executive sponsor who signs off on the result |
| Exit | What happens to the data and the users if the targets are missed |

Source: VEN session; the pilot gate checklist on the VEN playbook. Pricing and conversion clauses for any pilot are on [pilot to paid contract](/library/gtm/pilot-to-paid-contract/).

Pilots in health care convert more often than founders fear. In Rock Health's 2017 survey of **85** digital health founders, almost **70%** of pilots converted to paying customers, with little difference between paid and unpaid pilots. About **69%** had an active user within six months of the handshake, and another **20%** took seven months to a year. Founders rated finding the right buyer as the hardest step. The sample is small and old, and it covers payers and life sciences as well as providers.

There is no reliable public benchmark yet for hospital sales cycles at Seed to Series A, time through the security review, or the share of hospital pilots that become system contracts.

## Pick the right first customer

The VEN session panel offered four ways in that beat cold outreach to hospital executives:

- **Attach to a vetted vendor.** Sell as a feature of a company that has already cleared hospital security and legal review. Structure it with the terms on [channel partnerships](/library/gtm/channel-partnerships-co-selling/).
- **Work with healthcare consultancies.** EHR implementation partners and firms that advise hospital boards recommend tools tied to active projects.
- **Use cloud or platform co-selling with care.** These partners open doors in hospital IT. Plan how you will reach the COO or CFO from there.
- **Start outside the large systems.** A physician-founder on the panel suggested proving the product in private clinics or practices first. Menlo's survey shows outpatient providers buying faster than health systems.

Paid introductions and revenue-share deals with hospital insiders raise Anti-Kickback Statute and Stark Law questions when federally reimbursed services are involved. Disclosure alone does not settle them. Have healthcare counsel review any such arrangement before you use it.

:::steps Sell into a health system
1. **Qualify the system.** Name the board priority you serve and the budget source. Drop systems with neither.
2. **Find the sponsor.** Get the COO or department executive who controls budget, alongside the physician champion.
3. **Build the financial case.** The saving, replaced contract, or billable revenue, calculated for the CFO.
4. **Open security, BAA, and clinical review together.** Send your security packet and BAA template in the first week.
5. **Scope integration to Level 1.** One-way data into Epic or Oracle Health first.
6. **Write the expansion gate.** Clinical, operational, and financial targets, the trigger, and the signing owner.
7. **Track each gate's dates.** Log when each review opens and closes so you can forecast the next system.
:::

## Mistakes founders make with hospitals

- **Selling only to the physician.** The champion likes the product and cannot get IT, legal, or finance to move (VEN session).
- **Leaving the money question to the hospital.** At a **1.1%** median margin, a tool with no funded line waits for next year's budget.
- **Starting the BAA after you agree the pilot.** The privacy office's queue then sets your start date.
- **Building full two-way integration first.** It adds months of IT work the first workflow does not need.
- **Running a pilot with no written trigger.** Good results go back to committee.

## Sources

- [AHA, Fast Facts on U.S. Hospitals, 2026](https://www.aha.org/statistics/fast-facts-us-hospitals). Updated February 2026, from the 2024 AHA Annual Survey. **6,100** hospitals; **5,121** community hospitals; **3,567** community hospitals in a system; **1,797** rural community hospitals.
- [Kaufman Hall, Hospital performance remains tenuous as financial pressures mount and performance gaps widen](https://www.kaufmanhall.com/news/hospital-performance-remains-tenuous-financial-pressures-mount-and-performance-gaps-widen). 17 November 2026. Median adjusted year-to-date operating margin **1.1%** in September 2026; more than **1,300** hospitals from Strata Decision Technology.
- [Vizient, National Hospital Flash Report: September 2026 Data](https://www.vizient.com/insights/reports/national-hospital-flash-report/september-2026-data). 17 November 2026. Margin gap between higher- and lower-performing hospitals **19** percentage points.
- [Menlo Ventures, 2025: The State of AI in Healthcare (PDF)](https://menlovc.com/wp-content/uploads/2025/10/menlo%5Fventures%5Fhealthcare%5Fai%5Freport-2025-042726.pdf). October 2025. Morning Consult survey, August and September 2025, **700+** executives including **410+** provider technology decision makers. Health systems **8.0** months traditional IT, **6.6** months AI; outpatient providers **6.0** and **4.7** months. Menlo invests in health AI companies.
- [KLAS Research, US Acute Care EHR Market Share 2026](https://klasresearch.com/report/us-acute-care-ehr-market-share-2026-market-uncertainty-significantly-cuts-buying-decisions/3956). 14 May 2026. Hospitals affected by EHR purchase decisions down **40%** from 2024. Full data behind login.
- [TechTarget, Health systems delay EHR purchases amid uncertainty, rising AI investment](https://www.techtarget.com/searchhealthit/news/366643293/Health-systems-delay-EHR-purchases-amid-uncertainty-rising-AI-investment). 18 May 2026. From the KLAS report: Epic **43.7%**, Oracle Health **21.9%**, MEDITECH **14.7%** of acute care hospitals in 2025.
- [GHX and AHVAP, Healthcare value analysis today and tomorrow: key insights from the 2024 GHX/AHVAP survey (PDF)](https://www.ghx.com/media/cyidyjs2/healthcare-value-analysis-today-and-tomorrow_-key-insights-from-the-2024-ghx_ahvap-survey.pdf). Summer 2024 survey, **1,635** completed responses from **11,029** healthcare leaders; suppliers excluded. **85.11%** less-than-strong physician engagement; nearly **32%** rely mainly on evidence-based decision-making; committees of physicians, nurses, and supply chain staff.
- [Rock Health, Streamlining enterprise sales in digital health](https://rockhealth.com/insights/streamlining-enterprise-sales-in-digital-health/). 28 August 2017. **85** founders surveyed. Almost **70%** of pilots converted to paying customers; about **69%** had an active user within six months, **20%** in seven months to a year; health plan CEO quote on six to eight months of security assessment.
- [HHS, Privacy Rule: Business Associates](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html). BAA as satisfactory assurances before disclosure (45 CFR 164.502(e)); direct liability under the 2013 Omnibus Rule; subcontractors that handle PHI are business associates.
- [HHS, Breach Notification Rule](https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html). Business associate notice to the covered entity no later than **60** days from discovery; notice to the Secretary within **60** days for breaches affecting **500** or more individuals.
- [Federal Register, Annual Civil Monetary Penalties Inflation Adjustment](https://www.federalregister.gov/documents/2026/01/28/2026-01688/annual-civil-monetary-penalties-inflation-adjustment). HHS, 28 January 2026. HIPAA lowest culpability tier **$145** minimum, **$73,011** maximum per violation, **$2,190,294** calendar-year cap.
- [Federal Register, HIPAA Security Rule To Strengthen the Cybersecurity of Electronic Protected Health Information](https://www.federalregister.gov/documents/2025/01/06/2024-30983/hipaa-security-rule-to-strengthen-the-cybersecurity-of-electronic-protected-health-information). Proposed rule, 6 January 2025, 90 FR 898. Written verification from business associates at least once every **12** months.
- [McDermott Will & Schulte, Final action on HIPAA Security Rule modifications now projected for July 2027](https://www.mcdermottlaw.com/insights/final-action-on-hipaa-security-rule-modifications-now-projected-for-july-2027/). 16 July 2026. 2026 Unified Agenda lists the rule as a long-term action with final action projected for July 2027.
- [VEN (Venture Executive Network)](https://www.venexecs.com/?utm_source=founderdecisions&utm_medium=referral&utm_campaign=library&utm_content=selling-to-health-systems). Founder session on selling into health systems, November 2026, with two healthcare venture partners and a former health system chief medical officer. Executive sponsor over physician champion alone; financial case built for the CFO; expansion gates before the pilot; staged EHR integration with Epic and Oracle Health first; four entry paths; counsel review of paid introductions. Judgment only, not a survey. No closed-session numbers.

## Related

- [Go-to-market](/library/gtm/)
- [Selling to the enterprise](/library/gtm/sell-to-enterprise/)
- [How to convert a pilot to a paid contract](/library/gtm/pilot-to-paid-contract/)
- [SOC 2 for startups](/library/gtm/soc-2-for-startups/)
- [Internal champion in B2B sales](/library/gtm/internal-champion/)
- [Channel partnerships for startups](/library/gtm/channel-partnerships-co-selling/)
