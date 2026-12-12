---
# 🟡 Draft (2026-12-12) — see Korean twin.
draft: true
publishDate: 2027-03-09T00:00:00Z
author: NEXTO
title: 'Machine Vision Inspection Basics: Cameras, Lighting and Deep Learning'
excerpt: 'A beginner''s guide to machine vision quality inspection — choosing cameras, lenses and lighting, rule-based vs deep learning inspection, and how to roll it out on a production line.'
category: tech
tags:
  - Machine Vision
  - Visual Inspection
  - Deep Learning
  - Quality Inspection
  - Manufacturing AI
  - Tech Trends
---

Machine vision uses cameras and software to inspect products and reject defects automatically.
Automating visual inspection that used to be done by eye makes inspection faster and more consistent — and turns every result into data.
With **deep learning vision inspection**, manufacturers can now catch defects that traditional methods struggled with. Let's start with the building blocks.

## Components of a Machine Vision System

| Component | Role | What to consider |
|---|---|---|
| Camera | Captures the image | Resolution, frame rate, area scan vs line scan |
| Lens | Sets focus and field of view | Field of view (FOV), working distance, distortion |
| Lighting | Makes defects visible | Lighting technique and color, blocking ambient light |
| Trigger / sensor | Decides when to capture | Part detection, encoder sync |
| Inspection software | Pass/fail decision | Rule-based or deep learning |
| PLC integration | Reject and line control | Time to deliver the result |

On a moving conveyor, matching the **trigger and shutter speed** so every part is captured in the same position is the foundation.
For continuous materials such as film, web or sheet, a line scan camera that builds the image one line at a time is often the better choice.

## Good Inspection Starts with Lighting

Machine vision projects succeed or fail on **lighting** more often than on software. If the defect is not clearly visible in the image, no algorithm will find it reliably.

- **Backlight** — lights from behind to sharpen outlines, dimensions and holes.
- **Ring and bar lights** — general-purpose surface inspection.
- **Dome lights** — diffuse light that suppresses glare on shiny metal and film.
- **Coaxial lights** — reveal scratches and dents on flat, reflective surfaces.
- **Low-angle (dark-field) lights** — use shadows to highlight surface texture and embossing.

An enclosure that blocks changing sunlight and overhead lighting keeps results stable.

## Rule-Based vs Deep Learning Inspection

- **Rule-based inspection** — an engineer defines criteria such as brightness, edges and dimensions. It is fast and precise for well-defined tasks: gauging, barcode reading and OCR, presence/absence checks.
- **Deep learning inspection** — the model learns from images of good and defective parts. It excels at irregular defects such as scratches, stains and foreign matter, and at products that vary naturally even when good.

When defect samples are scarce, **anomaly detection** — training only on good parts and flagging anything unusual — is a practical option.
Many lines combine both: rule-based tools for alignment and measurement, deep learning for cosmetic defects.

## Rolling It Out on the Line

1. **Define defects** — agree, with physical samples, which defects to catch and from what size.
2. **Imaging feasibility (POC)** — confirm the camera and lighting combination actually makes the defects visible.
3. **Develop or train** — build inspection rules or train the model.
4. **Integrate with the line** — connect to the PLC for automatic rejection and log results to [MES](/en/services/mes).
5. **Operate and retrain** — track false rejects and escapes, then refine criteria and models.

Building on equipment control and data collection, NEXTO helps manufacturers evaluate [manufacturing AI](/en/services/ai) applications.

> Look up machine vision terms in our [glossary](/en/glossary#machine-vision), or [contact us](/en/contact) to discuss vision inspection for your line.
