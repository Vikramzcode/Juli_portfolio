---
title: "Katyani AgriTech — Data Organization & Business Support"
cardTitle: "Katyani AgriTech"
tags: ["Data Cleanup", "MySQL", "Excel", "Python"]
tools: "Excel, Python (Pandas), MySQL"
duration: "Feb 2025 – Jul 2025"
role: "Data Analyst Intern"
tagline: "Cleaned 11K+ rows of business data for lead tracking and management review."
outcome: "Reduced manual cleanup time by structuring a repeatable PDF → CSV → MySQL pipeline."
order: 2
---

## The business question

Katyani AgriTech's internal teams were tracking leads and management
reports out of mixed PDF exports and ad-hoc Excel files. The same lead
appeared in multiple sources with inconsistent fields, which made it
impossible to answer simple questions like "how many qualified leads
came in this month?" or "which acquisition channel converts best?"

I was brought in to organise the underlying data so the lead-tracking
and review reports could be trusted.

## The data

- ~11,000 rows of business records across multiple PDF exports.
- ~5,000 column-equivalents when union'd into a single canonical schema.
- Source files in inconsistent formats — PDF tables, manually-typed
  Excel sheets, and intermediate CSV dumps.

## What I did

1. **Profiled before cleaning.** Loaded each source into Pandas, printed
   null counts, dtype, and value counts per column before writing a
   single transformation. Made a one-page "issues found" log that
   became the cleaning to-do list.
2. **Built a PDF → CSV → MySQL pipeline.** PDF tables were extracted
   into intermediate CSVs, validated against the canonical schema, then
   loaded into MySQL so analysts could query rather than scroll.
3. **Standardised lead status and source fields.** Casing, whitespace,
   and synonym variants ("electronics" / "Electronics" / "ELEC") were
   collapsed to a single canonical value per field.
4. **Wrote a reusable cleaning notebook.** Same script can be re-run on
   the next month's exports without modification — important because
   raw data was going to keep arriving.
5. **Prepared management-review summaries.** Pivot-table style rollups
   of lead volumes by source, by status, and by week, exported as PDF
   for the management review meeting.

## What changed

- Lead-tracking reports moved from ad-hoc Excel pulls to a single
  MySQL-backed view. Same definition, every time.
- Cleanup time for a new month of data dropped from manual eyeballing
  to a single notebook run plus a five-minute review of the issue log.
- Decision-making conversations could now reference "the data" instead
  of "your spreadsheet vs my spreadsheet."

## Limits & what I'd do next

- Three months of data isn't enough to detect seasonal lead patterns.
  With twelve months I'd add a seasonality layer to the lead-source
  analysis and look at conversion-rate decay over time.
- The pipeline still requires me to kick it off manually. The natural
  next step is an Airflow / cron schedule so cleanup runs nightly.
- I'd add a lightweight data-quality scorecard (null %, duplicate rate,
  referential integrity) that runs every load and emails a summary,
  so issues are caught the same day rather than at the next review.
