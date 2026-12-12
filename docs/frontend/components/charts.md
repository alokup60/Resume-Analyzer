# Shared Chart Components — `components/charts/`

**Status:** Folder scaffolded; chart implementation and Chart.js integration are pending.

## Purpose

Contains shared chart wrappers and visualization helpers used by one or more features.

## Approved direction

Chart.js is the selected visualization library in the project handbook. It is intended for visualizing analysis and skill-comparison information.

## Responsibilities when implemented

- Provide reusable chart containers and responsive sizing.
- Centralize common legend, tooltip, and label formatting.
- Handle loading, no-data, and error states.
- Provide an accessible textual explanation or data alternative where practical.

## Boundary

A generic radar-chart wrapper belongs here. The transformation of a particular analysis result into radar-chart datasets belongs in `features/analyses/`.
