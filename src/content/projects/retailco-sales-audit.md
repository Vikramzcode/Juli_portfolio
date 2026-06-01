---
title: "RetailCo Q1 Sales Audit — End-to-End Analytics & Decision Platform"
cardTitle: "RetailCo Q1 Sales Audit"
tags: ["Python", "SQL", "Power BI", "Forecasting", "FastAPI"]
tools: "Python (Pandas, NumPy, statsmodels), SQL, Power BI (DAX), FastAPI, ReportLab"
duration: "Two-week engagement · 2025"
role: "Data / Business Analyst"
tagline: "Turned 3 raw CSVs into a 14-feature decision platform with one consistent story from KPIs to the CFO deck."
outcome: "Raised the automated data-quality score from 33 to 100 and gave the CEO a single source of truth across dashboard, PDF, and API."
highlights:
  - "14 connected features"
  - "Data quality: 33 → 100"
  - "$283K Q1 revenue audited"
  - "90-day forecast + live API"
order: 1
---

## The business question

RetailCo is a 12-store retail chain across three US regions — Northeast,
Midwest, and West — selling Electronics, Furniture, Stationery, and
Appliances. Management handed over Q1 2024 sales as three raw CSV files
and one underlying question: **can this data be trusted enough to make
decisions on?**

The files disagreed with each other and with themselves — mixed date
formats, duplicate transactions, inconsistent region spellings, negative
discounts, missing revenue. The CEO couldn't answer the basics — "which
stores are actually profitable?", "is the business growing?" — without
someone re-checking the spreadsheet first.

The two-week brief: turn three untrustworthy CSVs into a decision platform
the CEO could read in ten minutes.

## The data

- **`sales.csv`** — 281 transactions (date, store, product, qty, price,
  discount, revenue, salesperson). The fact table.
- **`products.csv`** — 15 products (category, unit price, unit cost,
  supplier).
- **`stores.csv`** — 12 stores (city, region, manager, opened date).
- **13 distinct data-quality issues** seeded across the three files — the
  kind of mess real exports actually carry.

## What I did

I built it in two arcs: a clean, trustworthy dataset first, then 14
connected features on top of it.

**1. Made the data trustworthy.** Title-cased categories, parsed three
different date formats to ISO, removed duplicate transaction IDs, reset
negative discounts to zero, recomputed missing revenue from
`qty × price × (1 − discount)`, and collapsed region spellings to one
canonical value each. Every change was logged. A data-quality engine
scored the result against six checks — nulls, duplicates, invalid
discounts, invalid dates, outliers, referential integrity — taking the
score from **33/100 on the raw data to 100/100 on the clean set.**

**2. Built an engine layer.** A KPI engine bundled revenue, profit, and
growth into one schema reused everywhere downstream — **$283,283 Q1
revenue, 43.25% margin, +27% growth.** SQL window functions did the
ranking work: `RANK() OVER (PARTITION BY region)`, `LAG()` for
month-over-month, cumulative `SUM() OVER (ORDER BY)`, and `DENSE_RANK()`
for top-3 products per region.

**3. Built an analytics layer.** A weighted store-performance score
(revenue / profit / growth / orders) sorted all 12 stores into tiers from
Elite to Critical. A profitability breakdown surfaced where a store or
product's revenue rank diverged from its profit rank. A regional engine
attached an action to each region — INVEST / INTERVENE / OPTIMISE /
MAINTAIN — and an insight generator wrote the findings as
Insight → Driver → Recommendation cards.

**4. Built a decision-intelligence layer.** Five anomaly detectors flagged
**17 transactions** (revenue spikes, quantity outliers, extreme discounts,
store-day z-spikes, margin anomalies), each tagged with a root-cause
hypothesis — 4 fraud candidates, 13 likely legitimate. A product engine
tagged every SKU (Best Seller / High Margin / Discount-Dependent /
Underperformer). A six-page Power BI dashboard was specced page by page,
one view per stakeholder — CEO, Ops, Regional Manager, Category Manager,
Data team.

**5. Built a strategic layer.** A BCG-style profitability matrix
(Star / Volume Driver / Hidden Gem / Problem Product) to spot promotion
candidates. A Holt-Winters 90-day forecast with a 95% confidence band. An
8-section executive PDF (ReportLab) with embedded charts, and a FastAPI
service exposing 10 endpoints plus auto-generated Swagger docs.

**6. Kept every layer consistent.** The same **$283,283** revenue number
appears in the JSON, the CSV, the executive PDF, the API response, and the
final 10-slide CFO deck — no silent drift between tools.

## What changed — the findings

After 14 features, the data told one coherent story.

1. **Revenue ≠ profit.** Standing Desk is revenue #2 but **profit #1**
   ($28K at 44% margin, beating Laptop Pro 15's $22K at 31%). The top 3
   products make up **56% of total profit** — a concentration risk worth
   naming in any plan. *Action:* shift the merchandising mix toward
   Furniture where floor space allows; audit the discount approval flow on
   the headline Electronics SKUs.
2. **February was noise, March is the trajectory.** Jan $87K → Feb $85K
   (−2.3%) → Mar $111K (+30%), net Q1 **+27%**. The dip didn't propagate.
   *Action:* plan against the March trajectory, not the Q1 average.
3. **Half the portfolio is dragging.** 6 of 12 stores fall into Weak or
   Critical tiers, contributing only **34% of Q1 revenue.** The 3 Critical
   stores all share metros with a larger sister store that cannibalises
   their catchment. *Action:* a market-overlap study before any capex move.

**Regional verdict:** Northeast → MAINTAIN (biggest revenue, modest
growth — the cash cow). Midwest → INVEST (solid +31% growth, good margin,
broad 5-store base — the safest bet). West → INVEST with a caveat (best
margin and +87% growth, but riding on just 2 stores).

## Limits & what I'd do next

- The Q2 forecast (~**$288K**, roughly flat with Q1) rests on three months
  of training data with no seasonality assumed. The wide confidence band
  *is* the honest answer — not a number to quote to two decimals. Twelve
  months would let me model seasonality properly.
- The West region's growth rides on two stores. The number is real; its
  durability isn't proven. I'd watch Q2 before treating +87% as a trend.
- The Power BI dashboard is built to a documented spec but still assembled
  by hand. The natural next step is a scheduled refresh so the executive
  pages stay current without a manual rebuild.
