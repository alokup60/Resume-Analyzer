# Roadmaps module — `src/modules/roadmaps/`

## Purpose

The roadmaps module will own personalized learning roadmaps derived from an analysis. It manages roadmap content and user progress independently of the analysis result.

## Current status

The directory is a structural placeholder. No roadmap routes, models, services, persistence or progress endpoints are implemented yet.

## Expected responsibilities

- Generate a learning roadmap from analysis results.
- Preserve the original AI-generated baseline separately from user edits.
- Allow the user to customize duration, learning pace and roadmap items according to approved product behavior.
- Track progress using explicit user-managed states.
- Distinguish free and paid learning resources.
- Keep a roadmap associated with its originating analysis.

## Related components

- `modules/analyses/`: source of skill gaps and priorities.
- `modules/skills/`: normalized skill references.
- `jobs/analysis/` or a future roadmap job: long-running generation if required.

The data model identifies Roadmap and RoadmapItem. Detailed state transitions and resource contracts should be documented before implementation.
