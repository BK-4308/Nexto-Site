---
# 🟡 Draft (2026-12-12) — see Korean twin.
draft: true
publishDate: 2027-03-23T00:00:00Z
author: NEXTO
title: 'Factory Time-Series Data — Tag Design, Sampling, Storage and Dashboards'
excerpt: 'A practical guide to collecting, storing and using manufacturing time-series data: tag naming, sampling rates, time-series databases and dashboards.'
category: tech
cover: scada
tags:
  - Time-Series Data
  - Time-Series Database
  - Data Historian
  - Dashboard
  - SCADA
  - Tech Trends
---

Temperature, pressure, motor current, production counts — values that are recorded continuously over time are
**time-series data**. Most manufacturing data falls into this category, and smart factory initiatives, predictive maintenance
and AI analytics all start here. Data is only useful later if it is collected and stored well today.
Here is a step-by-step guide from tag design to dashboards.

## 1. Tag Design — Start with Naming Rules

In PLC and SCADA systems, each data point is called a **tag**. Once you have hundreds or thousands of tags, inconsistent names quickly become a problem.

- **Hierarchical names** — follow a `Site.Line.Equipment.Signal` pattern, e.g. `P1.MIX01.MOTOR.CURRENT`.
- **Units and ranges** — store engineering units (°C, A, kg) and normal operating ranges with each tag.
- **Signal types** — distinguish analog values, discrete states (run/stop) and counters (cumulative output) so each can be stored and aggregated appropriately.

Set the rules once and new equipment can follow the same pattern.

## 2. Sampling Rate — Not Everything Needs One-Second Data

Choose the sampling rate based on **how fast the signal changes and what you will use it for**.

| Example signal | Typical approach |
|---|---|
| Motor current, vibration | Fast (sub-second to seconds) — for anomaly detection |
| Temperature, humidity, level | Seconds to tens of seconds — slow-changing values |
| Run/stop, alarms | Record on change (event-based) |
| Production and energy totals | Per minute, or aggregated per shift/day |

A **deadband** — storing a value only when it changes by more than a set amount — can greatly reduce storage.

## 3. Storage — Why a Time-Series Database

A general relational database works at first, but queries slow down and storage grows as data accumulates.
A **time-series database** is built for time-ordered data:

- Fast time-range queries and aggregations (average, min, max).
- Compression that cuts disk usage.
- **Retention policies** — keep raw data for a set period, then downsample older data to minute or hourly averages.

General-purpose options such as InfluxDB and TimescaleDB, or an industrial data historian, are common choices. See also [time-series data in our glossary](/en/glossary#timeseries).

## 4. Putting the Data to Work

Expand use step by step: **visualize, compare, then predict**.

1. **Dashboards** — real-time trend charts for equipment status, output and alarms.
2. **Comparison and reports** — automatic shift and daily production reports, energy usage.
3. **Analytics** — anomaly detection, predictive maintenance and correlating process conditions with quality.

Keep clocks synchronized between PLCs and servers from day one — misaligned timestamps undermine every analysis that follows.

NEXTO builds PLC and SCADA data collection and [equipment monitoring](/en/glossary#monitoring) systems tailored to each site.

> Want to learn more terms? Visit our [glossary](/en/glossary), or [contact us](/en/contact) about data collection and dashboards.
