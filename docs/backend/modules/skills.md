# Skills module — `src/modules/skills/`

## Purpose

The skills module will own the normalized skill catalog and its relationship to target roles. It helps keep skill names and role requirements consistent across analyses and learning roadmaps.

## Current status

The directory is a structural placeholder. No skill models, endpoints or business logic are implemented yet.

## Expected responsibilities

- Maintain canonical skill records.
- Associate target roles with required skills and importance/level information.
- Provide consistent identifiers and labels to analyses and roadmaps.
- Avoid creating duplicate skill records due to spelling or naming variations.

## Related components

- `modules/target-roles/`: defines roles that require skills.
- `modules/analyses/`: compares resume evidence against role skills.
- `modules/roadmaps/`: creates learning actions for skills that need improvement.

The approved domain model includes Skill and RoleSkill entities. Detailed proficiency scales and source-of-truth management should be specified before implementation.
