# Target roles module — `src/modules/target-roles/`

## Purpose

The target-roles module will manage the controlled catalog of career roles that a user can select for resume analysis. A role is expected to have a defined set of required skills and relevance/importance information.

## Current status

The directory is a structural placeholder. No role endpoints, models, validation or persistence logic are implemented yet.

## Expected responsibilities

- Provide searchable/selectable target roles.
- Maintain the role-to-skill requirements relationship.
- Represent role requirements in a consistent form so analyses compare resumes against a stable baseline.
- Support controlled updates to the role catalog.

## Related components

- `modules/skills/`: skill catalog and role-skill relationship.
- `modules/analyses/`: consumes the selected role requirements.

The project data model currently identifies TargetRole, Skill and RoleSkill as domain entities. The exact administrative workflow and role catalog source are still to be designed.
