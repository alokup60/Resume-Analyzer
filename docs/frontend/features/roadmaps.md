# Roadmaps Feature — `features/roadmaps/`

**Status:** `RoadmapDetailPage` and `roadmapsApi.ts` implemented and wired to `/api/v1/roadmaps/active` and `/api/v1/roadmaps/:id` (progress updates, pace/duration baseline reset); `LearningRoadmapTab` also provides standalone analysis tab controls.

## Purpose

Owns the learning roadmap experience associated with an analysis.

## Approved behavior

- A roadmap is generated automatically on first visit when none exists.
- The user can customize the plan while preserving the AI-generated baseline separately.
- The user selects learning duration and pace.
- Resources may be free or paid and must be labelled accurately.
- Progress tracking is manual and user-managed.
- The roadmap is not auto-started.
- The first incomplete item is expanded by default.
- Generation presents a preview and requires confirmation.

## Responsibilities

- Display roadmap items and progress states.
- Support user edits and explicit confirmation.
- Display resource type and cost labels supplied by trusted data.
- Present generation, update, and failure states.

## Boundary

The frontend manages interaction and display. The backend stores roadmap state and retains the AI baseline separately from user customization.
