# Analyses module — `src/modules/analyses/`

## Purpose

The analyses module will orchestrate resume-to-role analysis and own the persisted analysis result. It is the core domain feature that compares resume evidence with target-role requirements and returns an explainable result.

## Current status

The directory is a structural placeholder. No analysis routes, controllers, services, repositories, models or AI orchestration are implemented yet. The current `/api/v1/health` endpoint is not an analysis endpoint.

## Expected responsibilities

- Accept an analysis request referencing an owned resume and target role.
- Orchestrate analysis work, likely asynchronously for longer-running processing.
- Persist a historical snapshot so a past result does not silently change when role requirements, prompts or AI behavior change.
- Return skill-gap classifications and explainable evidence.
- Coordinate background analysis work through `jobs/analysis/` when queue technology is selected.

## Approved result terminology

The product design has approved four skill evidence categories:

- **Matched**
- **Partially Matched**
- **Missing Evidence** — means the resume does not show evidence; it does not prove the user lacks the skill.
- **Unclear Evidence**

Beginner/Intermediate/Advanced proficiency should only be shown when sufficient resume evidence exists; otherwise use **Insufficient Evidence**. Avoid fabricating resume quotations or evidence.

## Related components

- `modules/resumes/`: source resume and parsed snapshot.
- `modules/target-roles/` and `modules/skills/`: comparison baseline.
- `jobs/analysis/`: future asynchronous analysis processing.
- `modules/roadmaps/`: roadmap generated from an analysis.
- `integrations/ai/`: provider adapter, when chosen.

The AI provider and queue technology remain open choices.
