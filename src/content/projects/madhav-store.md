---
title: "Madhav Store — Sales Reporting & Power BI Dashboard"
cardTitle: "Madhav Store"
tags: ["Power BI", "KPI Dashboard", "Sales Reporting"]
tools: "Power BI, Excel, MySQL"
duration: "Apr 2025 – Jul 2025"
role: "Data Analyst Intern"
tagline: "Built an interactive Power BI dashboard to monitor daily and monthly sales performance."
outcome: "Gave management a single view of revenue and product trends, replacing ad-hoc Excel pulls."
order: 3
---

## The business question

Madhav Store's management was running the business out of Excel summaries
that one team member built by hand each week. The reports answered
"what was last week's revenue?" but couldn't answer "which products are
trending up?" or "which day-of-week drives the most sales?" without
another round of manual work.

The brief: build a single Power BI dashboard that management could open
on a Monday morning and read in under five minutes.

## The data

- Daily sales transactions across multiple product categories.
- Product master file with category, sub-category, and unit price.
- Both files reached me as Excel exports; consistent schema but with
  the usual issues — mixed date formats, occasional null product IDs,
  blank discount cells.

## What I did

1. **Cleaned the source files in Excel and Python.** Parsed dates to
   ISO format, filled blank discount cells with zero (after confirming
   that was the intent with the team), and standardised product
   category naming.
2. **Defined the KPIs with management before building.** Total Revenue,
   Total Orders, Average Order Value (AOV), Revenue by Category,
   Revenue by Day-of-Week. Five KPIs, not fifty.
3. **Loaded the cleaned data into MySQL.** Power BI connected to MySQL
   rather than a stale Excel export, so the dashboard could be refreshed
   without manually swapping files.
4. **Built the Power BI dashboard.**
   - KPI cards at top — same height, currency-formatted, large callout font.
   - Monthly revenue trend line with a category slicer.
   - Horizontal bar chart for top products by revenue.
   - Day-of-week heatmap for spotting weekend patterns.
   - One-line annotations under every chart so a non-technical reader
     gets the takeaway without staring at axes.
5. **Used AWS S3** for storing and sharing the underlying CSV exports
   so the team could pull historical snapshots if needed.

## What changed

- Management stopped asking the analyst for ad-hoc reports — the
  dashboard answered the standard questions on its own.
- The "weekly summary" prep effort dropped to roughly a coffee's worth
  of time on Monday morning.
- Surprises were caught faster — when Day-of-Week revenue dipped, the
  trend was visible in the heatmap on the same Monday rather than at
  month-end.

## Limits & what I'd do next

- The dashboard reads from a static MySQL snapshot, not a live feed.
  Next step is a scheduled refresh so Monday morning data really is
  Sunday-night-fresh.
- I'd add a forecast page using Exponential Smoothing on three months
  of revenue history — directional, not precise, with the confidence
  caveat stated on the page so management plans against a range, not
  a single number.
- A "category manager" view (treemap by margin, slicer by product tag)
  would let category owners self-serve without needing analyst time.
