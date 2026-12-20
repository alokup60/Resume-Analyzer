# Analyses Feature — `features/analyses/`

**Status:** Guided three-step workflow (`NewAnalysisPage`), preview submission contract (`analysisWorkflow.ts`), history view (`AnalysisHistoryPage`), and result overview tabs (`AnalysisOverviewPage`, `SkillsGapTab`, `LearningRoadmapTab`) UI implemented; live backend API integration is pending.

## Purpose

Owns the analysis lifecycle presented to the user: preparing an analysis, reviewing inputs, viewing results, and revisiting historical analyses.

## Approved behavior

- New analysis follows a guided three-step flow.
- Analysis does not start until the user explicitly reviews and confirms.
- Score presentation includes an explanation; the score is an estimate, not an official ATS score.
- Failed analysis offers a retry path.
- Revisiting old results revalidates according to the approved flow while preserving historical snapshot integrity on the backend.
- Skill categories: Matched, Partially Matched, Missing Evidence, and Unclear Evidence.
- Missing Evidence means evidence was not shown in the resume; it does not prove the user lacks the skill.
- Proficiency levels are shown only where resume evidence is sufficient; otherwise use Insufficient Evidence.
- Do not invent resume quotations.

## Responsibilities

- Compose analysis pages and feature components.
- Present analysis status and results returned by the backend.
- Render skill comparison visualizations using shared chart components.
- Present ordered improvement recommendations and their priorities.
- Handle loading, processing, failed, retry, and historical-result states.

## Boundary

The frontend must not fabricate the score, skill evidence, or recommendations. The backend/analysis service is authoritative for generated results.
